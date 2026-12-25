import os
import fitz
import chromadb
import joblib
from groq import Groq
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv


load_dotenv()

embedder      = SentenceTransformer('all-MiniLM-L6-v2')
chroma_client = chromadb.PersistentClient(path="./chroma_db")
groq_client   = Groq(api_key=os.getenv("GROQ_API_KEY"), timeout=8)


def chunk_text(text, chunk_size=400, overlap=80):
    chunks, start = [], 0
    while start < len(text):
        chunk = text[start:start + chunk_size].strip()
        if chunk:
            chunks.append(chunk)
        start += chunk_size - overlap
    return chunks


def extract_and_chunk_pdfs(pdf_folder="./knowledge_base"):
    all_chunks, all_ids, all_metas = [], [], []
    counter = 0
    for filename in os.listdir(pdf_folder):
        if filename.endswith(".pdf"):
            doc  = fitz.open(os.path.join(pdf_folder, filename))
            text = "".join(page.get_text() for page in doc)
            doc.close()
            for chunk in chunk_text(text):
                all_chunks.append(chunk)
                all_ids.append(f"chunk_{counter:04d}")
                all_metas.append({"source": filename})
                counter += 1
    return all_chunks, all_ids, all_metas


def build_vector_store(pdf_folder="./knowledge_base"):
    try:
        collection = chroma_client.get_collection("railway_knowledge")
        print(f"Loaded existing vector store: {collection.count()} chunks")
        return collection
    except Exception:
        print("Building vector store from PDFs...")
        collection = chroma_client.create_collection(
            name="railway_knowledge",
            metadata={"hnsw:space": "cosine"}
        )
        all_chunks, all_ids, all_metas = extract_and_chunk_pdfs(pdf_folder)
        batch_size = 50
        for i in range(0, len(all_chunks), batch_size):
            batch_embeddings = embedder.encode(
                all_chunks[i:i+batch_size]
            ).tolist()
            collection.add(
                documents=all_chunks[i:i+batch_size],
                embeddings=batch_embeddings,
                ids=all_ids[i:i+batch_size],
                metadatas=all_metas[i:i+batch_size]
            )
        print(f"Vector store built: {collection.count()} chunks")
        return collection
    


def build_retrieval_query(train_type, route_demand, wl_position,
                           travel_class, quota, season):
    parts = []
    if quota == "TQ":
        parts.append("Tatkal quota waitlist confirmation")
    else:
        parts.append("general quota GNWL confirmation chances")
    parts.append(f"{travel_class} class waitlist")
    if season == "Peak":
        parts.append("peak season waitlist clearance")
    if train_type == "Premium":
        parts.append("Rajdhani premium train waitlist")
    if wl_position > 20:
        parts.append("high waitlist number unlikely confirm")
    else:
        parts.append("low waitlist number confirmation probability")
    return " ".join(parts)


def retrieve_context(collection, query, n_results=3):
    query_embedding = embedder.encode([query]).tolist()
    results = collection.query(
        query_embeddings=query_embedding,
        n_results=10
    )
    chunks  = results['documents'][0]
    sources = [m['source'] for m in results['metadatas'][0]]

    seen, diverse = set(), []
    for source, chunk in zip(sources, chunks):
        if source not in seen:
            diverse.append((source, chunk))
            seen.add(source)
        if len(diverse) == n_results:
            break
    return diverse



def build_prompt(user_input, ml_probability, retrieved_chunks):
    context = "\n\n".join([
        f"[Source: {source}]\n{chunk}"
        for source, chunk in retrieved_chunks
    ])

    if ml_probability < 0.35:
        confidence = "unlikely to confirm (low probability)"
    elif ml_probability < 0.60:
        confidence = "uncertain — could go either way"
    else:
        confidence = "likely to confirm (high probability)"

    return f"""You are an expert on Indian Railways waitlist system.

A passenger has the following ticket details:
{user_input}

Our ML model predicts a {ml_probability:.0%} probability of confirmation.
This means the ticket is {confidence}.

IMPORTANT: Your explanation MUST be consistent with this probability.
Do not say the ticket is likely to confirm if probability is below 40%.
Do not say the ticket is unlikely to confirm if probability is above 65%.

Here is relevant context from official Indian Railways documents:
{context}

In 3-4 sentences explain:
1. Whether this ticket is likely to confirm based on the {ml_probability:.0%} probability
2. Which specific factors from the ticket details are helping or hurting confirmation chances
3. One practical piece of advice for this passenger

Be direct and honest. Start your response with the probability assessment."""


def generate_explanation(user_input, ml_probability, retrieved_chunks):
    prompt = build_prompt(user_input, ml_probability, retrieved_chunks)
    response = groq_client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_completion_tokens=512,
    )
    return response.choices[0].message.content


def predict_and_explain(
    collection, train_type, route_demand, wl_position,
    days_before, travel_class, quota, season, day_of_week
):
    # load model artifacts
    xgb_model     = joblib.load("./model/xgb_model.pkl")
    scaler        = joblib.load("./model/scaler.pkl")
    feature_names = joblib.load("./model/feature_names.pkl")

    # ordinal encodings
    demand_map = {"Low": 1, "Medium": 2, "High": 3, "Very High": 4}
    class_map  = {"SL": 1, "3A": 2, "2A": 3, "CC": 4}
    season_map = {"Off": 1, "Normal": 2, "Peak": 3}

    input_dict = {
        "route_demand":          demand_map[route_demand],
        "wl_position":           wl_position,
        "days_before_departure": days_before,
        "class":                 class_map[travel_class],
        "quota":                 1 if quota == "TQ" else 0,
        "season":                season_map[season],
        "day_of_week_Mon": 1 if day_of_week == "Mon" else 0,
        "day_of_week_Sat": 1 if day_of_week == "Sat" else 0,
        "day_of_week_Sun": 1 if day_of_week == "Sun" else 0,
        "day_of_week_Thu": 1 if day_of_week == "Thu" else 0,
        "day_of_week_Tue": 1 if day_of_week == "Tue" else 0,
        "day_of_week_Wed": 1 if day_of_week == "Wed" else 0,
        "train_type_Express":   1 if train_type == "Express"   else 0,
        "train_type_Long":      1 if train_type == "Long"      else 0,
        "train_type_Premium":   1 if train_type == "Premium"   else 0,
        "train_type_Superfast": 1 if train_type == "Superfast" else 0,
    }

    import pandas as pd
    input_df = pd.DataFrame([input_dict])
    input_df[['wl_position', 'days_before_departure']] = scaler.transform(
        input_df[['wl_position', 'days_before_departure']]
    )
    input_df['wl_x_days']       = input_df['wl_position'] * input_df['days_before_departure']
    input_df['tatkal_x_wl']     = input_df['quota'] * input_df['wl_position']
    input_df['demand_x_season'] = input_df['route_demand'] * input_df['season']
    input_df = input_df[feature_names]

    # predict
    probability = float(xgb_model.predict_proba(input_df)[0][1])

    # retrieve
    query     = build_retrieval_query(train_type, route_demand,
                                       wl_position, travel_class,
                                       quota, season)
    retrieved = retrieve_context(collection, query)

    # explain
    user_summary = f"""
    - Train type: {train_type}
    - Class: {travel_class}
    - Quota: {quota}
    - WL Position: {wl_position}
    - Days before departure: {days_before}
    - Season: {season}
    - Route demand: {route_demand}
    - Day of travel: {day_of_week}
    """

    try:
        explanation = generate_explanation(
            user_summary, probability, retrieved)
        if not explanation:
            raise ValueError("Empty explanation")
    except Exception as e:
        print(f"Explanation failed: {e}")
        explanation = (
            f"Estimated confirmation chance: {probability:.0%}. "
            "A detailed explanation is unavailable right now. "
            "Please check your PNR status before travelling."
        )

    return {
        "probability":    round(probability * 100, 1),
        "explanation":    explanation,
        "retrieved_from": [source for source, _ in retrieved]
    }