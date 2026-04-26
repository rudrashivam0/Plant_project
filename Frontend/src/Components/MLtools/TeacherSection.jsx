import React from "react";
import Icon from "./Icon";

export default function TeacherSection({ copyToClipboard }) {
  return (
    <section className="w-full py-10 md:py-14 px-4 md:px-6 -mt-8 z-10 relative">

      {/* ===================== 3 INFORMATION CARDS ===================== */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ----------- NPK Guideline Card ----------- */}
        <div className="p-6 rounded-2xl crystal-card border crystal-border hover:crystal-hover transition shadow-sm">
          <h3 className="font-bold text-xl mb-3 text-green-800 flex items-center gap-2">
            <Icon name="FlaskConical" className="w-5 h-5" /> Soil Nutrients (NPK)
          </h3>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Standard nutrient availability ranges for most field crops:
          </p>

          <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
            <li><strong>N (Nitrogen):</strong> 0–100 mg/kg</li>
            <li><strong>P (Phosphorus):</strong> 0–100 mg/kg</li>
            <li><strong>K (Potassium):</strong> 0–500 mg/kg</li>
          </ul>

          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => copyToClipboard("N:40,P:20,K:30")} className="chip">N:40 • P:20 • K:30</button>
            <button onClick={() => copyToClipboard("N:10,P:10,K:5")} className="chip">N:10 • P:10 • K:5</button>
          </div>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.fao.org/soils-portal/soil-survey/soil-nutrients/en/"
            className="mt-4 block text-sm text-blue-700 font-semibold hover:text-blue-900 transition"
          >
            FAO: Soil nutrient guide →
          </a>
        </div>

        {/* ----------- pH & Rainfall Card ----------- */}
        <div className="p-6 rounded-2xl crystal-card border crystal-border hover:crystal-hover transition shadow-sm">
          <h3 className="font-bold text-xl mb-3 text-amber-800 flex items-center gap-2">
            <Icon name="Droplet" className="w-5 h-5" /> pH & Rainfall
          </h3>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            <strong>pH Guide:</strong><br />
            <span className="text-gray-700">Acidic &lt; 6.5 → Neutral 6.5–7.5 → Alkaline &gt; 7.5</span>
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={() => copyToClipboard("pH:6.5")} className="chip-amber">Ideal pH: 6.5</button>
            <button onClick={() => copyToClipboard("rainfall:25")} className="chip">Rainfall: 25 mm</button>
          </div>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://mausam.imd.gov.in/"
            className="mt-4 block text-sm text-blue-700 font-semibold hover:text-blue-900 transition"
          >
            IMD Weather & Rainfall (India) →
          </a>
        </div>

        {/* ----------- Temperature & Humidity Card ----------- */}
        <div className="p-6 rounded-2xl crystal-card border crystal-border hover:crystal-hover transition shadow-sm">
          <h3 className="font-bold text-xl mb-3 text-blue-800 flex items-center gap-2">
            <Icon name="Cloud" className="w-5 h-5" /> Temperature & Humidity
          </h3>

          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            Enter temperature in °C and humidity in %. Use your local weather app or field sensors for better accuracy.
          </p>

          <button
            onClick={() => copyToClipboard("temperature:25,humidity:60")}
            className="chip-blue"
          >
            25°C • 60% humidity
          </button>

          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.windfinder.com/"
            className="mt-4 block text-sm text-blue-700 font-semibold hover:text-blue-900 transition"
          >
            Live temperature & humidity →
          </a>
        </div>

      </div>

      {/* ===================== TEACHER TIPS ===================== */}
      <div className="max-w-6xl mx-auto mt-8 p-5 rounded-xl crystal-info shadow-inner text-sm text-gray-800">
        <h4 className="font-bold text-base text-gray-900 flex items-center gap-2">
          <Icon name="Lightbulb" className="w-4 h-4 text-green-600" /> Expert Tips for Better Accuracy
        </h4>

        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Always fill all <strong>NPK and environmental values</strong> for the best prediction accuracy.</li>
          <li>For disease detection, use <strong>clear daylight images</strong> with the leaf centered and background clean.</li>
          <li>If a prediction shows <strong>low confidence</strong>, retake the photo from a closer angle.</li>
          <li>AI tools provide guidance — always confirm critical decisions with a <strong>local agronomy expert</strong>.</li>
        </ul>
      </div>
    </section>
  );
}
