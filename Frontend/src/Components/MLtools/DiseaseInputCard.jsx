import React from "react";
import Icon from "./Icon";
import Spinner from "./Spinner";

/**
 * Disease input card (improved UI/UX).
 * Props:
 * - potatoImage, potatoPreview, onFileChange, onPredict, loading, onClear
 * - potatoResult, topConfidence, LOW_CONF_THRESHOLD
 */
export default function DiseaseInputCard({
  potatoImage,
  potatoPreview,
  onFileChange,
  onPredict,
  loading,
  onClear,
  potatoResult,
  topConfidence,
  LOW_CONF_THRESHOLD,
}) {
  return (
    <div className="p-6 rounded-2xl crystal-card border crystal-border shadow-lg">

      {/* HEADER */}
      <h4 className="font-bold text-xl mb-4 text-gray-900 flex items-center gap-2">
        <Icon name="Camera" className="w-6 h-6 text-blue-700" />
        Upload or Capture Leaf Image
      </h4>

      <div className="flex flex-col gap-5">

        {/* UPLOAD AREA */}
        <div className="p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-400 transition bg-white/70">
          <label
            htmlFor="file-upload"
            className="flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3 text-blue-700 font-semibold text-sm sm:text-base">
              <Icon name="Upload" className="w-5 h-5" />
              <span>{potatoImage ? "Change Image" : "Tap to Upload / Capture"}</span>
            </div>

            <div className="text-[11px] sm:text-xs text-gray-600">
              JPEG / PNG • Recommended 800×800px
            </div>
          </label>

          <input
            id="file-upload"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={onFileChange}
            className="sr-only"
            aria-label="Upload leaf image"
          />
        </div>

        {/* PREVIEW */}
        {potatoPreview && (
          <div className="relative w-full h-52 sm:h-60 rounded-xl overflow-hidden shadow-md border border-gray-200 transition-all">
            <img
              src={potatoPreview}
              alt="Leaf preview"
              className="w-full h-full object-cover"
            />

            {/* LOW CONFIDENCE WARNING */}
            {potatoResult &&
              topConfidence(potatoResult.probabilities) < LOW_CONF_THRESHOLD && (
                <div className="absolute inset-0 bg-red-600/50 flex items-center justify-center p-3">
                  <span className="text-white text-sm font-semibold bg-red-700/90 px-3 py-1 rounded-lg shadow">
                    LOW CONFIDENCE — RETAKE IMAGE
                  </span>
                </div>
              )}
          </div>
        )}

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* DETECT BUTTON */}
          <button
            onClick={onPredict}
            disabled={loading}
            className={`w-full px-6 py-3 rounded-xl text-white font-semibold shadow 
              ${loading ? "bg-gray-400" : "bg-gradient-to-r from-blue-600 to-indigo-500 hover:scale-[1.02]"} 
              transition transform active:scale-95`}
            aria-disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2 justify-center">
                <Spinner />
                Detecting…
              </span>
            ) : (
              "Predict Disease"
            )}
          </button>

          {/* CLEAR BUTTON - always visible on mobile now */}
          <button
            onClick={onClear}
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-gray-300 bg-white text-sm font-medium hover:bg-gray-100 active:scale-95 transition"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
