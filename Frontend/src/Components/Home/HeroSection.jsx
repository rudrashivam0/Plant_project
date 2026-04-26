import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Scan, Sparkles, ShoppingBag, ArrowRight } from "lucide-react";

export default function UltraModernHeroSection() {
  const navigate = useNavigate();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const handleclick = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first to access ML Tools.");
      return;
    }
    navigate("/ML-tools");
  };

  const handleclick2 = () => {
    navigate("/products");
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onTouchMove={(e) => {
        const t = e.touches[0];
        const x = (t.clientX / window.innerWidth - 0.5) * 20;
        const y = (t.clientY / window.innerHeight - 0.5) * 20;
        setMousePos({ x, y });
      }}
      className="relative w-full min-h-[calc(100vh-80px)] bg-white pt-24 pb-20 overflow-hidden transition-all"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_1px)] bg-[size:34px_34px] opacity-40"></div>

      {/* Soft Blobs */}
      <div className="absolute top-1/4 left-[15%] w-56 h-56 bg-green-100/60 rounded-full blur-[100px] animate-blob"></div>
      <div className="absolute bottom-1/4 right-[10%] w-60 h-60 bg-blue-100/60 rounded-full blur-[120px] animate-blob-delay"></div>

      <div className="max-w-[1400px] relative z-10 mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative">

          {/* LEFT SIDE */}
          <div
            className="order-1 relative z-20 text-center lg:text-left space-y-8 pb-10 transition-transform duration-300"
            style={{ transform: `translate3d(${mousePos.x / 5}px, ${mousePos.y / 7}px, 0)` }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-100 rounded-full mx-auto lg:mx-0">
              <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></div>
              <span className="text-sm font-medium text-green-700">AI for Agriculture</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight text-gray-900">
              Detect. Predict.
              <br />
              <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-transparent">
                Grow Smarter.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
              Detect diseases early with AI tools, choose crops backed by real data,
              and find the right farming products — all in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button
                className="px-8 py-4 bg-green-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:scale-[1.03] hover:-translate-y-1 active:scale-95 shadow-md hover:shadow-green-400/50 transition-all"
                onClick={handleclick}
              >
                Scan Your Plant <ArrowRight className="w-5 h-5" />
              </button>

              <button
                className="px-8 py-4 bg-white rounded-xl border border-gray-300 font-semibold hover:border-green-600 hover:text-green-600 hover:scale-[1.03] hover:-translate-y-1 active:scale-95 transition-all"
                onClick={handleclick2}
              >
                Marketplace
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-10 pt-4">
              {[
                ["97.6%", "Disease Accuracy"],
                ["25K+", "Daily Predictions"],
                ["50+", "Crops Supported"],
              ].map(([n, t]) => (
                <div key={n} className="text-center hover:scale-110 transition-transform">
                  <div className="text-4xl font-extrabold text-gray-900">{n}</div>
                  <p className="text-sm text-gray-500">{t}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="order-2 relative flex items-center justify-center mt-[-40px] sm:mt-[-60px] lg:mt-0 z-10">

            {/* HERO IMAGE */}
            <div
              className="relative w-full max-w-xl sm:max-w-md lg:max-w-xs transition-transform duration-300"
              style={{ transform: `translate3d(${mousePos.x / 10}px, ${mousePos.y / 10}px, 0)` }}
            >
              <div className="relative animate-imgFloat hover:scale-[1.03] transition-all duration-500">
                <div className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-[70%] h-10 rounded-full bg-black/25 blur-2xl opacity-50"></div>
                <img src="hero1.png" alt="Smart farming" className="w-full h-auto rounded-2xl drop-shadow-2xl" />
              </div>
            </div>

            {/* MOBILE FLOATING CARDS */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col gap-50 lg:hidden z-20">

              <div
                className="w-54 p-4 rounded-2xl backdrop-blur-xl bg-white/40 border border-white/50 animate-cardFloatSm shadow-lg flex flex-col items-center text-center active:scale-95 active:rotate-1 transition-all"
                style={{ boxShadow: "0 8px 20px #10b98155" }}
              >
                <Scan className="w-6 h-6 text-green-600 mb-2" />
                <p className="text-sm font-bold text-gray-800">Leaf Check</p>
                <p className="text-xs text-green-600 font-medium">AI Scan</p>
              </div>

              <div
                className="w-56 p-4 rounded-2xl backdrop-blur-xl bg-white/40 border border-white/50 animate-cardFloatSmDelay shadow-lg flex flex-col items-center text-center active:scale-95 active:rotate-1 transition-all"
                style={{ boxShadow: "0 8px 20px #3b82f655" }}
              >
                <Sparkles className="w-6 h-6 text-blue-600 mb-2" />
                <p className="text-sm font-bold text-gray-800">Soil Match</p>
                <p className="text-xs text-blue-600 font-medium">Ideal Crop</p>
              </div>
            </div>

            {/* DESKTOP FLOATING CARDS */}
            <div className="hidden lg:block pointer-events-none">
              {[
                { pos: "top-[25%] left-[50%]", color: "#10b981", bg: "bg-green-500", icon: <Scan />, title: "Leaf Spot", subtitle: "88% confidence" },
                { pos: "top-40 left-[4%] -translate-y-1/2", color: "#3b82f6", bg: "bg-blue-500", icon: <Sparkles />, title: "Rice Crop", subtitle: "Ideal for your soil" },
                { pos: "bottom-[15%] left-[50%]", color: "#f59e0b", bg: "bg-amber-500", icon: <ShoppingBag />, title: "Organic Fertilizer", subtitle: "Boosts growth" },
                { pos: "top-[55%] left-[18%] -translate-y-1/2", color: "#ef4444", bg: "bg-red-500", icon: <Scan />, title: "Early Detection", subtitle: "High accuracy" },
              ].map((card, i) => (
                <div key={i} className={`absolute ${card.pos} w-56 animate-cardFloat transition-all duration-500`}>
                  <div
                    className="relative p-4 rounded-2xl backdrop-blur-xl bg-white/30 border border-white/40 hover:-translate-y-3 hover:scale-[1.08] transition-all duration-500"
                    style={{ boxShadow: `0 12px 35px ${card.color}55, 0 0 35px ${card.color}35, inset 0 0 25px ${card.color}20` }}
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 to-transparent opacity-30"></div>
                    <div className="relative flex items-start gap-3">
                      <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center text-white shadow-xl`}>
                        {card.icon}
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">AI Insight</p>
                        <p className="text-[15px] font-bold text-slate-900">{card.title}</p>
                        <p className="text-xs font-medium" style={{ color: card.color }}>{card.subtitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0) scale(1); }
          50% { transform: translate(10px, -10px) scale(1.05); }
        }
        @keyframes blobDelay {
          0%, 100% { transform: translate(0) scale(1); }
          50% { transform: translate(-10px, 10px) scale(1.05); }
        }
        @keyframes cardFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-cardFloat { animation: cardFloat 7s ease-in-out infinite; }

        /* MOBILE CARD FLOAT */
        @keyframes cardFloatSm {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-6px) scale(1.04); }
        }
        @keyframes cardFloatSmDelay {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(6px) scale(1.04); }
        }

        .animate-cardFloatSm { animation: cardFloatSm 5s ease-in-out infinite; }
        .animate-cardFloatSmDelay { animation: cardFloatSmDelay 5s ease-in-out infinite; }

        @keyframes imgFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-imgFloat { animation: imgFloat 6s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
