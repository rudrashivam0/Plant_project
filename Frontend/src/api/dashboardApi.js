// src/api/dashboardApi.js
import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000/api/dashboard", // local
  "https://brilliant-caring-production.up.railway.app/api/dashboard", // production
];

// 🔐 Auth Header
const authHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
    },
  };
};

// 🔁 Universal GET with fallback
const getRequest = async (endpoint) => {
  for (let baseURL of BASE_URLS) {
    try {
      const res = await axios.get(`${baseURL}${endpoint}`, authHeader());
      return res;
    } catch (err) {
      console.warn(`❌ Failed on ${baseURL}`);
    }
  }
  throw new Error("All servers failed ❌");
};

// -------------------
// 🧪 Dummy Data
// -------------------

const dummyUserDashboard = () => ({
  summary: {
    totalPurchases: 4,
    totalSpent: 1240,
    repeatSellerRate: 25,
    favoriteCategory: "vegetables",
  },
  charts: {
    monthlySpend: { Jan: 300, Feb: 200, Mar: 400, Apr: 340 },
    dailySpend: {
      "2025-11-01": 120,
      "2025-11-02": 80,
      "2025-11-03": 40,
      "2025-11-04": 100,
    },
    categoryStats: { vegetables: 3, seeds: 1, tools: 0 },
  },
  recentOrders: [],
});

const dummySellerDashboard = () => ({
  summary: {
    totalProducts: 12,
    totalOrders: 34,
    totalRevenue: 15240,
    avgOrderValue: 448,
    walletBalance: 3200,
    repeatBuyers: 6,
  },
  charts: {
    monthlySales: { Jan: 3400, Feb: 2100, Mar: 4200, Apr: 5940 },
    dailySales: { "2025-11-01": 300, "2025-11-02": 400 },
    topProducts: [["Wheat Seeds", 12], ["Fertilizer X", 9], ["Hand Hoe", 5]],
  },
  inventoryStatus: {
    lowStock: [],
    outOfStock: [],
    outdated: [],
  },
  recentOrders: [],
});

const dummyAdminDashboard = () => ({
  summary: {
    totalUsers: 1200,
    totalSellers: 210,
    totalAdmins: 3,
    totalProducts: 3500,
    totalOrders: 9800,
    totalRevenue: 432000,
  },
  charts: {
    monthlyRevenue: { Jan: 12000, Feb: 15000, Mar: 20000 },
    dailyRevenue: {},
    categoryStats: { seeds: 120, tools: 80, fertilizers: 220 },
  },
  insights: {
    topSellers: [{ seller: "Ramesh", totalSales: 25000 }],
    bestProducts: [],
  },
  recentOrders: [],
});

// -------------------
// ✅ User Dashboard
// -------------------
export const getUserDashboard = async () => {
  try {
    const res = await getRequest("/user");
    return res.data.dashboard || dummyUserDashboard();
  } catch (err) {
    console.warn("Using dummy user dashboard");
    return dummyUserDashboard();
  }
};

// -------------------
// ✅ Seller Dashboard
// -------------------
export const getSellerDashboard = async () => {
  try {
    const res = await getRequest("/seller");
    return res.data.dashboard || dummySellerDashboard();
  } catch (err) {
    console.warn("Using dummy seller dashboard");
    return dummySellerDashboard();
  }
};

// -------------------
// ✅ Admin Dashboard
// -------------------
export const getAdminDashboard = async () => {
  try {
    const res = await getRequest("/admin");
    return res.data.dashboard || dummyAdminDashboard();
  } catch (err) {
    console.warn("Using dummy admin dashboard");
    return dummyAdminDashboard();
  }
};