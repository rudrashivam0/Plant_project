import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000", // local backend
  "https://plantify-web-ml-production-61ce.up.railway.app", // production
];

// 🔁 Create dynamic request function (instead of fixed instance)
const createAPI = (baseURL) => {
  const instance = axios.create({
    baseURL: `${baseURL}/api/ml`,
  });

  // 🔐 Attach token
  instance.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");
    if (token) req.headers.Authorization = `Bearer ${token}`;
    return req;
  });

  return instance;
};

// 🔁 Universal ML Request (AUTO FALLBACK)
const mlRequest = async (method, endpoint, data, config = {}) => {
  for (let baseURL of BASE_URLS) {
    try {
      const API = createAPI(baseURL);

      const res = await API({
        method,
        url: endpoint,
        data,
        ...config,
      });

      return res; // ✅ success
    } catch (err) {
      console.warn(`❌ ML failed on ${baseURL}`);
    }
  }

  throw new Error("All ML servers failed ❌");
};

// -------------------
// 🌾 CROP
// -------------------
export const predictCrop = async (values) => {
  const res = await mlRequest("post", "/crop", values);
  return res.data;
};

// -------------------
// 🥔 POTATO
// -------------------
export const predictPotato = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await mlRequest("post", "/potato", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};