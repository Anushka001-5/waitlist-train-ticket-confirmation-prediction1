import trainImg from "../assets/pexels-shox-32707630.jpg";
import { useNavigate } from "react-router-dom";
import trainLogo from "../assets/trainLogo.png"

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030712] p-2">
      <div
        className="
          relative
          overflow-hidden
          rounded-2xl
          border border-slate-800
          min-h-screen
        "
      >
        {/* Background Image */}
        <img
          src={trainImg}
          alt="Train Background"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Glow Effects */}
        <div className="absolute top-0 left-0 h-96 w-96 bg-violet-600/20 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-96 w-96 bg-purple-600/20 blur-[180px]" />

        {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-8 py-6">
      <div className="w-14 h-14 rounded-full overflow-hidden">
         <img
          src={trainLogo}
          alt="Train Logo"
          className="w-full h-full object-cover"
        />
      </div>

          <button className="text-white font-medium hover:text-violet-400 transition px-8 py-6">
            Log in →
          </button>
        </nav>
{/* Hero Content */}
<div className="relative z-20 flex flex-col items-center justify-center text-center min-h-[85vh] px-6">

  {/* Content Wrapper */}
  <div className="max-w-4xl mx-auto">

    {/* Badge */}
    <div
      className="
      inline-flex
      items-center
      gap-2
      rounded-full
      border border-violet-500/30
      bg-violet-500/10
      px-5 py-2
      text-violet-300
      backdrop-blur-md
      mb-8
      "
    >
      AI Powered Railway Analytics
    </div>

    <br />
    <br/>

    {/* Heading */}
    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
      Predict Your
      <br />
      <span className="text-violet-400">
        Ticket Confirmation
      </span>
    </h1>
<br />
    {/* Subtitle */}
    <h2 className="mt-6 text-2xl text-amber-200">
      Analyse. Predict. Travel.
    </h2>
<br />
    {/* Description */}
    <p className="animate-marquee whitespace-nowrap mt-8 max-w-3xl mx-auto text-lg text-slate-300 leading-relaxed">
      Stop guessing your waitlist status. Our intelligent prediction system
      analyzes railway booking trends and journey patterns to estimate your
      ticket's confirmation probability, helping you make smarter travel
      decisions.
    </p>
<br />
<br />
    {/* Buttons */}
    <div className="mt-20 flex flex-wrap justify-center">
      <button
        onClick={() => navigate("/predict")}
        className="
        px-10 py-4
        rounded-xl
        font-semibold
        text-lg
        text-white
        bg-linear-to-r
        from-violet-500
        to-indigo-500
        hover:scale-105
        transition-all
        duration-300
        shadow-lg
        shadow-violet-500/30
        "
      >
        Get Started
      </button>
    </div>
<br />

    {/* Stats */}
    <div className="grid grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto text-center">

  <div>
    <h3 className="text-2xl font-bold text-violet-400">
      95%
    </h3>
    <p className="text-slate-300">
      Prediction Accuracy
    </p>
  </div>

  <div>
    <h3 className="text-2xl font-bold text-violet-400">
      50K+
    </h3>
    <p className="text-slate-300">
      Historical Records
    </p>
  </div>

  <div>
    <h3 className="text-2xl font-bold text-violet-400">
      Instant
    </h3>
    <p className="text-slate-300">
      Results
    </p>
  </div>

</div>
  </div>
<br />
  {/* Feature Cards */}
<div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">

  <div
    className="
    bg-white/5
    backdrop-blur-xl
    border border-white/10
    rounded-2xl
    p-5
    text-center
    "
  >
    <h3 className="text-lg font-semibold text-white">
      AI Prediction
    </h3>
  </div>

  <div
    className="
    bg-white/5
    backdrop-blur-xl
    border border-white/10
    rounded-2xl
    p-5
    text-center
    "
  >
    <h3 className="text-lg font-semibold text-white">
      Real-Time Analysis
    </h3>
  </div>

  <div
    className="
    bg-white/5
    backdrop-blur-xl
    border border-white/10
    rounded-2xl
    p-5
    text-center
    "
  >
    <h3 className="text-lg font-semibold text-white">
      Smart Travel Planning
    </h3>
  </div>

</div>

</div>
  </div>
    </div>
  );
}