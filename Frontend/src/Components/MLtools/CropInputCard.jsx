import React from "react";
import Icon from "./Icon";
import Spinner from "./Spinner";

/** Recommended ranges and units for better user readability */
const fieldMeta = {
  n: { label: "Nitrogen (N)", range: "50–150", unit: "kg/ha" },
  p: { label: "Phosphorus (P)", range: "20–80", unit: "kg/ha" },
  k: { label: "Potassium (K)", range: "20–150", unit: "kg/ha" },
  temperature: { label: "Temperature", range: "20–35", unit: "°C" },
  humidity: { label: "Humidity", range: "40–90", unit: "%" },
  ph: { label: "Soil pH", range: "5.5–7.5", unit: "pH" },
  rainfall: { label: "Rainfall", range: "200–900", unit: "mm" },
};

export default function CropInputCard({ cropInput, onChange, onSubmit, loading }) {
  return (
    <div className="p-6 rounded-2xl crystal-card border crystal-border shadow-lg">
      <h4 className="font-bold text-xl mb-4 text-gray-900 flex items-center gap-2">
        <Icon name="Pencil" className="w-5 h-5 text-green-700" /> Enter Soil & Weather Values
      </h4>

      <form
        onSubmit={(e) => { e.preventDefault(); onSubmit(); }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        aria-label="Crop input form"
      >
        {Object.keys(cropInput).map((k) => {
          const info = fieldMeta[k.toLowerCase()] || null;

          return (
            <label key={k} className="flex flex-col">
              {/* Label + Range Info */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-700 font-medium">
                  {info?.label || k.toUpperCase()}
                </span>

                {info && (
                  <span className="text-[10px] px-2 py-[2px] rounded-full bg-green-50 text-green-700 border border-green-200">
                    {info.range} {info.unit}
                  </span>
                )}
              </div>

              {/* Input */}
              <input
                name={k}
                value={cropInput[k]}
                onChange={onChange}
                type="number"
                step="any"
                placeholder={(info?.label || k.toUpperCase()) + (info ? ` (${info.unit})` : "")}
                className="p-3 rounded-xl border border-gray-200 bg-white/60 focus:ring-2 focus:ring-green-300 outline-none transition mt-1"
                aria-label={k}
              />
            </label>
          );
        })}

        {/* Submit Button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className={`mt-2 w-full px-6 py-3 rounded-xl text-white font-bold shadow ${
              loading ? "bg-gray-400" : "bg-gradient-to-r from-green-600 to-teal-500 hover:scale-[1.01]"
            }`}
            aria-disabled={loading}
          >
            {loading ? (
              <>
                <Spinner /> Predicting...
              </>
            ) : (
              "Predict Crop"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
