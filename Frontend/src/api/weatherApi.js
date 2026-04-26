// src/api/weatherApi.js
import axios from "axios";

const OPEN_METEO_BASE = "https://api.open-meteo.com/v1/forecast";

/**
 * Weather API using Open-Meteo (FREE)
 * Fetches current weather + last 30 days summary
 */
export const getWeatherSummary = async (lat, lon) => {
  try {
    const params = {
      latitude: lat,
      longitude: lon,
      hourly: "temperature_2m,relativehumidity_2m,windspeed_10m",
      daily: "temperature_2m_max,temperature_2m_min,precipitation_sum",
      past_days: 30,
      timezone: "auto",
    };

    const res = await axios.get(OPEN_METEO_BASE, {
      params,
      timeout: 8000, // 🔥 prevent long waiting
    });

    const hourly = res.data?.hourly || {};
    const daily = res.data?.daily || {};

    const current = {
      temperature: hourly.temperature_2m?.slice(-1)[0] ?? null,
      humidity: hourly.relativehumidity_2m?.slice(-1)[0] ?? null,
      windspeed: hourly.windspeed_10m?.slice(-1)[0] ?? null,
    };

    const last30 = {
      dailyDates: daily.time || [],
      dailyMax: daily.temperature_2m_max || [],
      dailyMin: daily.temperature_2m_min || [],
      dailyPrecip: daily.precipitation_sum || [],
    };

    return { current, last30 };

  } catch (err) {
    console.warn("Weather fetch failed:", err.message || err);

    // ✅ Optional fallback (safe default)
    return {
      current: { temperature: null, humidity: null, windspeed: null },
      last30: {
        dailyDates: [],
        dailyMax: [],
        dailyMin: [],
        dailyPrecip: [],
      },
    };
  }
};