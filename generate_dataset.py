import random
import pandas as pd

random.seed(42)

trains = [
    ("Vande Bharat Express",    "MMCT-ADI",   "Premium",   "High"),
    ("Gatimaan Express",        "NZM-VGLJ",   "Premium",   "High"),
    ("Tejas Express",           "LKO-NDLS",   "Premium",   "High"),
    ("Bhopal Shatabdi",         "RKMP-NDLS",  "Premium",   "High"),
    ("Mumbai-Delhi Rajdhani",   "CSMT-NZM",   "Premium",   "Very High"),
    ("Howrah-Mumbai Mail",      "HWH-CSMT",   "Express",   "Medium"),
    ("Grand Trunk Express",     "MAS-NDLS",   "Express",   "High"),
    ("Vivek Express",           "DBRG-NCJ",   "Long",      "Medium"),
    ("Duronto Express",         "MMCT-HAPA",  "Premium",   "High"),
    ("Humsafar Express",        "RMM-FZR",    "Express",   "High"),
    ("Garib Rath",              "YPR-KCVL",   "Budget",    "High"),
    ("Jan Shatabdi",            "KOTA-NZM",   "Express",   "Medium"),
    ("Kavi Guru Express",       "JMP-HWH",    "Express",   "Medium"),
    ("Mahamana Express",        "BSB-NDLS",   "Express",   "High"),
    ("Yuva Express",            "BDTS-NZM",   "Express",   "High"),
    ("AP Sampark Kranti",       "TPTY-NZM",   "Express",   "High"),
    ("Rajya Rani Express",      "LJN-MTC",    "Express",   "Medium"),
    ("ASR-NED SF",              "ASR-NED",    "Superfast", "Medium"),
    ("Kashi Vishwanath",        "BSBS-NDLS",  "Express",   "Very High"),
    ("DBRG-CAPE Express",       "DBRG-CAPE",  "Long",      "Medium"),
    ("GHY-TVC Express",         "GHY-TVC",    "Long",      "High"),
    ("SC-DNR Express",          "SC-DNR",     "Express",   "High"),
]


def get_season():
    return random.choices(
        ["Off", "Normal", "Peak"],
        weights=[0.3, 0.4, 0.3]
    )[0]


def confirmation_probability(wl, days_before, demand, season,
                              quota, travel_class, train_type):
    """
    Realistic confirmation probability using all key features.
    Each factor has a documented, defensible effect on clearance.
    """
    prob = 0.75

    # --- WL position: strongest single predictor ---
    # Higher WL number = much less likely to confirm
    prob -= wl * 0.012

    # --- Days before departure ---
    # Less time = less chance of cancellations freeing up seats
    prob -= max(0, 15 - days_before) * 0.012

    # --- Route demand ---
    demand_penalty = {
        "Very High": 0.18,
        "High":      0.10,
        "Medium":    0.04,
        "Low":       0.00,
    }
    prob -= demand_penalty.get(demand, 0)

    # --- Season ---
    season_penalty = {
        "Peak":   0.12,
        "Normal": 0.03,
        "Off":    0.00,
    }
    prob -= season_penalty.get(season, 0)

    # --- Quota ---
    # Tatkal quota has dedicated seats and clears much faster
    if quota == "TQ":
        prob += 0.15

    # --- Travel class ---
    # Premium classes (2A, 1A) have fewer coaches — harder to confirm
    class_penalty = {
        "2A": 0.08,
        "3A": 0.03,
        "SL": 0.00,
        "CC": 0.05,
    }
    prob -= class_penalty.get(travel_class, 0)

    # --- Train type ---
    # Premium trains (Rajdhani, Vande Bharat) are heavily booked
    # Budget trains (Garib Rath) have more flexibility
    type_adjustment = {
        "Premium":   -0.08,
        "Superfast": -0.04,
        "Express":    0.00,
        "Long":       0.02,
        "Budget":     0.05,
    }
    prob += type_adjustment.get(train_type, 0)

    # Clamp to valid probability range
    return max(min(prob, 0.95), 0.05)


# --- Dataset generation ---
rows = []

for _ in range(20000):
    train, route, ttype, demand = random.choice(trains)

    wl_position   = random.randint(1, 60)
    days_before   = random.randint(1, 30)
    travel_class  = random.choice(["SL", "3A", "2A", "CC"])
    quota         = random.choice(["GN", "TQ"])
    travel_season = get_season()
    weekday       = random.choice(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])

    prob = confirmation_probability(
        wl_position, days_before, demand, travel_season,
        quota, travel_class, ttype
    )

    confirmed = 1 if random.random() < prob else 0

    rows.append([
        train, route, ttype, demand,
        wl_position, days_before, travel_class,
        quota, travel_season, weekday, confirmed
    ])

df = pd.DataFrame(rows, columns=[
    "train_name", "route", "train_type", "route_demand",
    "wl_position", "days_before_departure", "class",
    "quota", "season", "day_of_week", "confirmed"
])

# --- Sanity checks ---
print("Dataset shape:", df.shape)
print("\nClass balance:")
print(df["confirmed"].value_counts(normalize=True).round(3))
print("\nSample rows:")
print(df.head())

df.to_csv("train_waitlist_dataset1.csv", index=False)
print("\nDataset saved to train_waitlist_dataset1.csv")
