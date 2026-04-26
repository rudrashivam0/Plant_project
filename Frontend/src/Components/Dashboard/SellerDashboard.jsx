// src/components/dashboard/SellerDashboard.jsx
import React, { useEffect, useState, useContext } from "react";
import { getSellerDashboard } from "../../api/dashboardApi";
import { getWeatherSummary } from "../../api/weatherApi";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../Loader";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

// Icons
import { AlertTriangle, Info } from "lucide-react";

export default function SellerDashboard() {
  const { user } = useContext(AuthContext);

  const [data, setData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loc, setLoc] = useState(null);
  const [loading, setLoading] = useState(true);

  const [usingDemo, setUsingDemo] = useState(false); // ⭐ NEW

  // -------------------------------
  // DEMO FALLBACK DATA
  // -------------------------------
  const DEMO_DATA = {
    summary: {
      totalProducts: 12,
      totalOrders: 48,
    },
    charts: {
      monthlySales: {
        Jan: 1200,
        Feb: 900,
        Mar: 1500,
        Apr: 1100,
        May: 1700,
      },
      topProducts: [
        ["Organic Fertilizer Pack", 58],
        ["Smart Irrigation Pipe Sensor", 40],
        ["Premium Soil Mix 5kg", 72],
      ],
    },
    recentOrders: [
      {
        _id: "demo1",
        product: { title: "Organic Fertilizer Pack" },
        buyer: { name: "Demo Buyer" },
        totalAmount: 799,
      },
      {
        _id: "demo2",
        product: { title: "Soil Moisture Sensor" },
        buyer: { name: "Test User" },
        totalAmount: 1499,
      },
    ],
  };

  // -------------------------------
  // FETCH ACTUAL DASHBOARD + WEATHER
  // -------------------------------
  useEffect(() => {
    (async () => {
      try {
        const dash = await getSellerDashboard();

        if (!dash || !dash.summary) {
          setUsingDemo(true);
          setData(DEMO_DATA);
        } else {
          setData(dash);
        }

        let lat = user?.location?.lat;
        let lng = user?.location?.lng;

        if (!lat || !lng) {
          try {
            const pos = await new Promise((res, rej) =>
              navigator.geolocation.getCurrentPosition(res, rej)
            );
            lat = pos.coords.latitude;
            lng = pos.coords.longitude;
          } catch {
            lat = 28.7041;
            lng = 77.1025;
          }
        }

        setLoc({ lat, lng });

        const w = await getWeatherSummary(lat, lng);
        setWeather(w);
      } catch (err) {
        console.warn("API Error — Using Demo Data:", err);
        setUsingDemo(true);
        setData(DEMO_DATA);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <Loader />;

  const summary = data.summary;
  const monthly = data.charts?.monthlySales || {};
  const monthlyData = Object.entries(monthly).map(([k, v]) => ({
    name: k,
    value: v,
  }));

  return (
    <div className="space-y-8">

      {/* 🔔 DEMO DATA ALERT */}
      {usingDemo && (
        <div className="p-4 bg-yellow-50 border border-yellow-300 text-yellow-700 rounded-lg shadow animate-fadeIn flex items-center gap-3">
          <AlertTriangle className="w-5 h-5" />
          <span>
            Real data not available. <strong>Showing Demo Data</strong> for preview.
          </span>
        </div>
      )}

      {/* =======================================================
          HEADER SUMMARY
      ======================================================= */}
      <div className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-slideUp">
        <div>
          <h2 className="text-lg font-semibold">Seller: {user?.name}</h2>
          <p className="text-gray-500">
            Products: {summary.totalProducts} — Orders: {summary.totalOrders}
          </p>
        </div>

        {/* <div className="flex gap-3 w-full md:w-auto">
          <button className="w-full md:w-auto px-4 py-2 rounded-lg bg-emerald-600 text-white shadow hover:scale-[1.03] transition">
            Update Profile
          </button>

          <button className="w-full md:w-auto px-4 py-2 rounded-lg bg-white border shadow hover:scale-[1.03] transition">
            Update Location
          </button>
        </div> */}
      </div>

      {/* =======================================================
          CHART + WEATHER
      ======================================================= */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* SALES CHART */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow animate-slideUp">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Monthly Sales</h3>
            <Info className="w-4 h-4 text-gray-400" />
          </div>

          <div style={{ height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={monthlyData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  dataKey="value"
                  stroke="#10B981"
                  strokeWidth={3}
                  type="monotone"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* WEATHER */}
        <div className="bg-white p-6 rounded-xl shadow animate-slideUp">
          <h3 className="font-semibold mb-2">Weather</h3>

          {weather ? (
            <div className="space-y-1">
              <div className="text-3xl font-bold">{weather.current.temperature ?? "--"}°C</div>
              <p className="text-sm text-gray-500">Humidity: {weather.current.humidity ?? "--"}%</p>
              <p className="text-sm text-gray-500">Wind: {weather.current.windspeed ?? "--"} m/s</p>
            </div>
          ) : (
            <p className="text-gray-500">Weather data not available</p>
          )}
        </div>
      </div>

      {/* =======================================================
          TOP PRODUCTS
      ======================================================= */}
      <div className="bg-white p-6 rounded-xl shadow animate-slideUp">
        <h3 className="font-semibold mb-3">Top Products</h3>

        <div className="grid gap-3">
          {data.charts.topProducts.map(([title, qty], i) => (
            <div
              key={i}
              className="flex justify-between items-center p-3 border rounded hover:bg-emerald-50 transition"
            >
              <div>{title}</div>
              <div className="text-emerald-600 font-bold">{qty}</div>
            </div>
          ))}
        </div>
      </div>

      {/* =======================================================
          RECENT ORDERS
      ======================================================= */}
      <div className="bg-white p-6 rounded-xl shadow animate-slideUp">
        <h3 className="font-semibold mb-3">Recent Orders</h3>

        {data.recentOrders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          <ul className="space-y-3">
            {data.recentOrders.map((o) => (
              <li
                key={o._id}
                className="flex justify-between p-3 border rounded hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-semibold">{o.product?.title}</p>
                  <p className="text-xs text-gray-500">Buyer: {o.buyer?.name}</p>
                </div>
                <div className="font-bold text-emerald-600">₹{o.totalAmount}</div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ===========================
          ANIMATIONS
      =========================== */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.7s ease-out;
        }
      `}</style>
    </div>
  );
}
