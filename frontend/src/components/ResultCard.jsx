import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import train from "../assets/trainNew.jpeg";

function getColor(probability) {
  if (probability >= 60) return "#22c55e";
  if (probability >= 35) return "#f59e0b";
  return "#ef4444";
}

function getVerdict(probability) {
  if (probability >= 60) return "Likely to Confirm";
  if (probability >= 35) return "Uncertain";
  return "Unlikely to Confirm";
}

function getConfidence(probability) {
  if (probability >= 70) return "High Confidence";
  if (probability >= 40) return "Medium Confidence";
  return "Low Confidence";
}

export default function ResultCard({ result }) {
  const [showExplanation, setShowExplanation] = useState(false);

  const navigate = useNavigate();

  const probability = result?.probability ?? 65;

  const explanation =
    result?.explanation ??
    "Based on the waitlist position, travel class, route demand and historical booking trends, the model predicts a strong likelihood of confirmation before departure.";

  const color = getColor(probability);

  const chartData = [
    {
      value: probability,
      fill: color,
    },
  ];

  return (
    <div
      className="
        relative
        min-h-screen
        overflow-hidden
        flex
        flex-col
        items-center
        justify-center
        px-4
        py-12
      "
    >
      {/* Background */}
      <img
        src={train}
        alt="Train"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Glow Effects */}
      <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-violet-500/20 blur-[150px]" />

      <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-[150px]" />

      {/* Heading */}
      <h1
        className="
          relative z-10
          text-5xl md:text-6xl
          font-extrabold
          text-center
          bg-linear-to-r
          from-blue-400
          via-violet-400
          to-purple-400
          bg-clip-text
          text-transparent
          mb-12
        "
      >
        Prediction Result
      </h1>

      {/* Gauge Section */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="absolute h-72 w-72 rounded-full bg-green-500/10 blur-[120px]" />

        <div
          className="
            relative
            shadow-[0_0_50px_rgba(34,197,94,0.35)]
            rounded-full
          "
        >
          <RadialBarChart
            width={320}
            height={320}
            cx={160}
            cy={160}
            innerRadius={110}
            outerRadius={135}
            barSize={18}
            data={chartData}
            startAngle={180}
            endAngle={-180}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />

            <RadialBar
              background={{ fill: "#1e293b" }}
              dataKey="value"
              angleAxisId={0}
            />
          </RadialBarChart>

          {/* Percentage */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-6xl font-bold"
              style={{ color }}
            >
              {probability}%
            </span>

            <span className="text-xs uppercase tracking-[5px] text-slate-300">
              Confirmation
            </span>
          </div>
        </div>

        {/* Verdict */}
        <div
          className="mt-6 text-3xl font-bold"
          style={{ color }}
        >
          {getVerdict(probability)}
        </div>

<br />

        {/* Confidence Badge */}
        <div
          className="
            mt-4
            mb-16
            px-5
            py-2
            rounded-full
            bg-green-500/20
            border
            border-green-500/30
            text-green-300
            font-medium
          "
        >
          {getConfidence(probability)}
        </div>
      </div>

      <br />

      {/* Journey Summary */}
      <div
        className="
          relative z-10
          w-full
          max-w-3xl
          rounded-3xl
          border border-white/10
          bg-slate-900/40
          backdrop-blur-2xl
          p-6
        "
      >
        <h3
          className="
            text-center
            text-xl
            font-bold
            bg-linear-to-r
            from-violet-300
            to-blue-300
            bg-clip-text
            text-transparent
            mb-12
            gap-2
          "
        >
          Journey Summary
        </h3>
<br />
        <div className="grid grid-cols-2 gap-4 text-slate-200">
          <div>Prediction Confidence</div>
          <div className="font-semibold text-green-400">
            {getConfidence(probability)}
          </div>

          <div>Confirmation Chance</div>
          <div className="font-semibold">
            {probability}%
          </div>

          <div>Status</div>
          <div
            className="font-semibold"
            style={{ color }}
          >
            {getVerdict(probability)}
          </div>
        </div>
      </div>

      {/* AI Explanation */}
      <div className="relative z-10 mt-8 w-full max-w-3xl">
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="
            w-full
            rounded-3xl
            border border-white/10
            bg-slate-900/40
            backdrop-blur-2xl
            p-6
            flex
            items-center
            justify-between
            hover:bg-slate-800/50
            transition-all
            duration-300
          "
        >
          <div className="text-left">
            <h3 className="text-lg font-semibold text-violet-300">
              AI Explanation
            </h3>

            <p className="text-sm text-slate-400">
              Click to view reasoning
            </p>
          </div>

          <span className="text-white text-2xl">
            {showExplanation ? "⌃" : "⌄"}
          </span>
        </button>

        <div
          className={`
            overflow-hidden
            transition-all
            duration-500
            ${
              showExplanation
                ? "max-h-96 opacity-100 mt-4"
                : "max-h-0 opacity-0"
            }
          `}
        >
          <div
            className="
              rounded-3xl
              border border-white/10
              bg-slate-900/40
              backdrop-blur-2xl
              p-6
            "
          >
            <p className="text-green-200 leading-8 text-justify">
              {explanation}
            </p>
          </div>
        </div>
      </div>

<br /> 

      {/* Predict Again */}
      <div className="relative z-10 mt-10">
        <button
          onClick={() => navigate("/predict")}
          className="
            px-8
            py-3
            rounded-xl
            bg-linear-to-r
            from-violet-500
            to-indigo-600
            text-white
            font-semibold
            hover:scale-105
            transition-all
            duration-300
            shadow-lg
            shadow-violet-500/20
          "
        >
          Predict Another Ticket
        </button>
      </div>
    </div>
  );
}