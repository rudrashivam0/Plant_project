import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000/api/users", // local
  "https://brilliant-caring-production.up.railway.app/api/users", // production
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

// 🔁 Universal Request Function (AUTO FALLBACK)
const request = async (method, endpoint, data = null, config = {}) => {
  for (let baseURL of BASE_URLS) {
    try {
      const res = await axios({
        method,
        url: `${baseURL}${endpoint}`,
        data,
        ...config,
      });
      return res; // ✅ success → stop here
    } catch (error) {
      console.warn(`❌ Failed on ${baseURL}`);
    }
  }

  throw new Error("All servers failed ❌");
};

// -------------------
// ✅ Register
// -------------------
export const registerUser = async (userData) => {
  const res = await request("post", "/register", userData);
  return res.data;
};

// -------------------
// ✅ Login
// -------------------
export const loginUser = async (credentials) => {
  const res = await request("post", "/login", credentials);
  return res.data;
};

// -------------------
// ✅ Get Me
// -------------------
export const getMe = async () => {
  const res = await request("get", "/me", null, authHeader());
  return res.data;
};

// -------------------
// ✅ Update Profile
// -------------------
export const updateUserProfile = async (formData) => {
  const res = await request("put", "/update", formData, {
    headers: {
      ...authHeader().headers,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

// -------------------
// ✅ Delete Request
// -------------------
export const requestAccountDeletion = async () => {
  const res = await request("delete", "/delete-request", null, authHeader());
  return res.data;
};

// -------------------
// ✅ Block User
// -------------------
export const blockUser = async (userId, reason) => {
  const res = await request(
    "put",
    "/block",
    { userId, reason },
    authHeader()
  );
  return res.data;
};

// -------------------
// ✅ Unblock User
// -------------------
export const unblockUser = async (userId) => {
  const res = await request(
    "put",
    "/unblock",
    { userId },
    authHeader()
  );
  return res.data;
};