import { useState } from "react";
import { useNavigate } from "react-router-dom";
import trainImg from "../assets/train.avif";
import axios from "axios";


const TRAINS = [
  "Mumbai-Delhi Rajdhani",
  "Mahamana Express",
  "Garib Rath",
  "Jan Shatabdi",
  "Kavi Guru Express",
  "ASR-NED SF",
  "Duronto Express",
  "Tejas Express",
  "Bhopal Shatabdi",
  "Grand Trunk Express",
  "SC-DNR Express",
  "Vivek Express",
  "DBRG-CAPE Express",
  "Howrah-Mumbai Mail",
  "Vande Bharat Express",
  "Kashi Vishwanath",
  "AP Sampark Kranti",
  "Gatimaan Express",
  "Rajya Rani Express",
  "GHY-TVC Express",
  "Yuva Express",
  "Humsafar Express"
];

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function PredictionForm() {
  const navigate = useNavigate();

const [form, setForm] = useState({
  train_name: "",
  wl_position: "",
  days_before: "",
  travel_class: "",
  quota: "",
});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid = Object.values(form).every(
    (value) => value !== "" && value !== null
  );

  const handlePredict = async () => {
    if (!isFormValid) return;

    try {
      const response = await axios.post(
        `${API_URL}/predict`,
        form
      );

      navigate("/result", {
        state: {
          result: response.data,
        },
      });
    } catch (error) {
      console.error(error);
      alert("Prediction failed.");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-12">

      {/* Background */}
      <img
        src={trainImg}
        alt="Train Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="fixed inset-0 -z-10 bg-slate-950/60" />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/75" />

      {/* Cyan Glow */}
      <div className="absolute top-20 left-20 h-96 w-96 rounded-full bg-cyan-500/15 blur-[180px]" />

      <div className="absolute bottom-20 right-20 h-96 w-96 rounded-full bg-blue-500/15 blur-[180px]" />

      {/* Main Card */}
      <div
        className="
          relative z-10
          w-full
          max-w-6xl
          rounded-3xl
          border border-white/10
          bg-slate-900/30
          backdrop-blur-2xl
          shadow-[0_8px_40px_rgba(0,0,0,0.5)]
          p-8
          md:p-14
        "
      >

        {/* Heading */}
        <h1
          className="
            text-center
            text-4xl
            md:text-6xl
            font-extrabold
            bg-linear-to-r
            from-cyan-300
            via-blue-400
            to-indigo-500
            bg-clip-text
            text-transparent
          "
        >
          Train Ticket Predictor
        </h1>
<br />
        {/* Description */}
        <p
          className="
            justify-items-center
            px-60
            text-slate-300
            text-lg
            max-w-full
            
            mt-5
            mb-14
            leading-relaxed
          "
        >
          Enter your journey details and get an AI-powered prediction of your waitlist confirmation chances.
        </p>

<br />
        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          <div>
  <label
    className="
      block
      mb-3
      text-lg
      font-semibold
      text-center
      text-amber-400
    "
  >
    Train Name
  </label>

  <select
    name="train_name"
    value={form.train_name}
    onChange={handleChange}
    className="
      w-full
      rounded-2xl
      border border-white/10
      bg-white/5
      backdrop-blur-md
      px-4
      py-3
      text-white
    "
  >
    <option value="" className="bg-slate-900">
      Select Train
    </option>

    {TRAINS.map((train) => (
      <option
        key={train}
        value={train}
        className="bg-slate-900"
      >
        {train}
      </option>
    ))}
  </select>
</div>

<div>
  <label className="block mb-3 text-lg font-semibold text-center text-amber-400">
    Travel Class
  </label>

  <select
    name="travel_class"
    value={form.travel_class}
    onChange={handleChange}
    className="
      w-full
      rounded-2xl
      border border-white/10
      bg-white/5
      px-4 py-3
      text-white
    "
  >
    <option value="" className="bg-slate-900">
      Select Class
    </option>

    <option value="SL" className="bg-slate-900">SL</option>
    <option value="3A" className="bg-slate-900">3A</option>
    <option value="2A" className="bg-slate-900">2A</option>
    <option value="CC" className="bg-slate-900">CC</option>
  </select>
</div>

<div>
  <label className="block mb-3 text-lg font-semibold text-center text-amber-400">
    Quota
  </label>

  <select
    name="quota"
    value={form.quota}
    onChange={handleChange}
    className="
      w-full
      rounded-2xl
      border border-white/10
      bg-white/5
      px-4 py-3
      text-white
    "
  >
    <option value="" className="bg-slate-900">
      Select Quota
    </option>

    <option value="GN" className="bg-slate-900">GN</option>
    <option value="TQ" className="bg-slate-900">TQ</option>
  </select>
</div>

          {/* WL Position */}
          <div>
            <label className="block mb-3 text-lg text-center font-semibold text-amber-400">
              WL Position
            </label>

            <input
              type="number"
              name="wl_position"
              value={form.wl_position}
              onChange={handleChange}
              placeholder="Enter WL Position"
              min={1}
              max={60}
              className="
                w-full
                rounded-2xl
                border border-white/10
                bg-slate-900/40
                px-4
                py-3
                text-white
                placeholder:text-slate-400
                outline-none
                transition-all
                duration-300
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-500/30
              "
            />
          </div>

          {/* Days Before */}
          <div className="md:col-span-2 flex justify-center">
          <div className="w-full md:w-1/2">
            <label className="block mb-3 text-lg font-semibold text-center text-amber-400">
              Days Before Departure
            </label>

            <input
              type="number"
              name="days_before"
              value={form.days_before}
              onChange={handleChange}
              placeholder="Days Remaining"
              min={1}
              max={30}
              className="
                w-full
                rounded-2xl
                border border-white/10
                bg-slate-900/40
                px-4
                py-3
                text-white
                placeholder:text-slate-400
                outline-none
                transition-all
                duration-300
                focus:border-cyan-400
                focus:ring-2
                focus:ring-cyan-500/30
              "
            />
          </div>
        </div>
        </div>

<br />
        {/* Divider */}
        <div className="mt-12 flex items-center gap-2">
          <div className="flex-1 border-t border-white/10"></div>

          <span className="px-4 text-slate-400 text-sm">
            Ready to Predict?
          </span>

          <div className="flex-1 border-t border-white/10"></div>
        </div>

<br />
        {/* Button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={handlePredict}
            disabled={!isFormValid}
            className={`
              px-14
              py-5
              rounded-2xl
              font-semibold
              text-lg
              text-white
              transition-all
              duration-300

              ${
                isFormValid
                  ? `
                    bg-linear-to-r
                    from-cyan-600
                    to-blue-600
                    hover:scale-105
                    hover:shadow-xl
                    hover:shadow-cyan-500/30
                  `
                  : `
                    bg-gray-700
                    opacity-50
                    cursor-not-allowed
                  `
              }
            `}
          >
            Predict Confirmation
          </button>
        </div>
      </div>
    </div>
  );
}
