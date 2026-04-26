// src/api/subscriptionApi.js
import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000/api/subscription", // local
  "https://brilliant-caring-production.up.railway.app/api/subscription", // production
];

// 🔐 Auth Header
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  },
});

// 🔁 Universal Request Function (AUTO FALLBACK)
const request = async (method, endpoint, data = null) => {
  for (let baseURL of BASE_URLS) {
    try {
      const res = await axios({
        method,
        url: `${baseURL}${endpoint}`,
        data,
        ...authHeader(),
      });
      return res;
    } catch (err) {
      console.warn(`❌ Subscription API failed on ${baseURL}`);
    }
  }

  throw new Error("All servers failed ❌");
};

/* ---------------------------------------------
   UPGRADE SUBSCRIPTION
----------------------------------------------*/
export const upgradeSubscription = async (planType, amount) => {
  const res = await request("post", "/upgrade", { planType, amount });
  return res.data;
};