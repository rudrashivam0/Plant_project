// src/api/productApi.js
import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000/api/products", // local
  "https://brilliant-caring-production.up.railway.app/api/products", // production
];

// 🔐 Auth Header
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
  },
});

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
      return res;
    } catch (err) {
      console.warn(`❌ Product API failed on ${baseURL}`);
    }
  }

  throw new Error("All servers failed ❌");
};

/* ---------------------------------------------
   ADD PRODUCT (multipart/form-data)
----------------------------------------------*/
export const addProduct = async (formData) => {
  const res = await request("post", "/add", formData, {
    headers: {
      ...authHeader().headers,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

/* ---------------------------------------------
   UPDATE PRODUCT (multipart/form-data)
----------------------------------------------*/
export const updateProduct = async (id, formData) => {
  const res = await request("put", `/update/${id}`, formData, {
    headers: {
      ...authHeader().headers,
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

/* ---------------------------------------------
   DELETE PRODUCT
----------------------------------------------*/
export const deleteProduct = async (id) => {
  const res = await request("delete", `/${id}`, null, authHeader());
  return res.data;
};

/* ---------------------------------------------
   GET ALL PRODUCTS (PUBLIC)
----------------------------------------------*/
export const getAllProducts = async () => {
  const res = await request("get", "/");
  return res.data;
};

/* ---------------------------------------------
   GET SINGLE PRODUCT
----------------------------------------------*/
export const getSingleProduct = async (id) => {
  const res = await request("get", `/${id}`);
  return res.data;
};