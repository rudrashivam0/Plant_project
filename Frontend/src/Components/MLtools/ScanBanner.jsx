import React, { useEffect, useState } from "react";
import Icon from "./Icon";

export default function SmartScanBanner({
  isPro,
  usage,
  dailyLimit,
  showUpgradeBanner,
  proScanCount,
  cooldownMinutes,
  onUpgradeClick,
}) {
  const [cooldown, setCooldown] = useState(cooldownMinutes * 60);

  // Cooldown timer for PRO users
  useEffect(() => {
    if (!isPro) return;
    if (cooldown <= 0) return;

    const interval = setInterval(() => {
      setCooldown((sec) => sec - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldown, isPro]);

  /* =====================================================
     FREE USER — HARD BLOCK BANNER
  ===================================================== */
  if (!isPro && showUpgradeBanner) {
    return (
      <div className="max-w-4xl mx-auto mb-6 px-4 animate-fadeIn">
        <div className="p-5 rounded-xl shadow bg-red-50/90 border border-red-300 backdrop-blur">

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 flex items-center justify-center rounded-full">
              <Icon name="ShieldOff" className="w-7 h-7 text-red-700" />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-red-800 text-lg">
                Daily Scan Limit Reached
              </h3>

              <p className="text-gray-700 text-sm mt-1">
                You’ve used all <b>{dailyLimit}</b> free scans for today.
                Upgrade to Pro for unlimited access.
              </p>

              {/* ⭐ New instructional line */}
              <p className="mt-2 text-xs text-gray-600 italic">
                Tip: When limits are reached, allow the app to refresh and try again tomorrow for new free scans.
              </p>

              <button
                onClick={onUpgradeClick}
                className="mt-3 px-5 py-2 rounded-lg font-semibold text-white 
                           bg-gradient-to-r from-red-600 to-red-500 
                           hover:scale-[1.03] active:scale-95 transition-all"
              >
                Upgrade to Pro
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  }

  /* =====================================================
     PRO USER — SOFT WARNING (20+ scans)
  ===================================================== */
  if (isPro && proScanCount >= 20) {
    return (
      <div className="max-w-4xl mx-auto mb-6 px-4 animate-fadeIn">
        <div className="p-5 rounded-xl shadow bg-amber-50/90 border border-amber-300">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 bg-amber-200 flex items-center justify-center rounded-full">
              <Icon name="AlertTriangle" className="w-7 h-7 text-amber-700" />
            </div>

            <div className="flex-1">
              <h3 className="font-bold text-amber-800 text-lg">
                You’ve Scanned Many Times Today
              </h3>

              <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                You have performed <b>{proScanCount}</b> AI scans today.
                If the plant still shows unclear symptoms, consider consulting a 
                <b> local agriculture expert</b> for confirmation.
              </p>

              {/* ⭐ New helpful guidance */}
              <p className="mt-2 text-xs text-gray-600 italic">
                Frequent scanning may cause inaccurate results if the camera or leaf is not steady.
                Try waiting a little before scanning again for the best accuracy.
              </p>

              {cooldown > 0 && (
                <p className="text-sm text-gray-700 mt-2">
                  ⏳ Please wait{" "}
                  <b>{Math.floor(cooldown / 60)}m {cooldown % 60}s</b> before scanning again.
                </p>
              )}

            </div>

          </div>
        </div>
      </div>
    );
  }

  return null;
}
