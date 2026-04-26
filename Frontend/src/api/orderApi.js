import axios from "axios";

// 🔥 Try LOCAL first, then PRODUCTION
const BASE_URLS = [
  "http://localhost:5000/api/orders", // local
  "https://brilliant-caring-production.up.railway.app/api/orders", // production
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
      console.warn(`❌ Orders API failed on ${baseURL}`);
    }
  }

  throw new Error("All servers failed ❌");
};

/* ----------------------------------------------------------
   PLACE ORDER
---------------------------------------------------------- */
export const placeOrder = async (data) => {
  const res = await request("post", "/place", data);
  return res.data;
};

/* ----------------------------------------------------------
   CANCEL ORDER (buyer)
---------------------------------------------------------- */
export const cancelOrder = async (orderId) => {
  const res = await request("post", "/cancel", { orderId });
  return res.data;
};

/* ----------------------------------------------------------
   CONFIRM SHIPMENT (seller)
---------------------------------------------------------- */
export const sellerConfirmShipment = async (orderId) => {
  const res = await request("post", "/confirm-shipment", { orderId });
  return res.data;
};

/* ----------------------------------------------------------
   CONFIRM DELIVERY (buyer)
---------------------------------------------------------- */
export const confirmDelivery = async (payload) => {
  const res = await request("post", "/confirm-delivery", payload);
  return res.data;
};

/* ----------------------------------------------------------
   REQUEST RETURN (buyer)
---------------------------------------------------------- */
export const requestReturn = async (orderId, reason) => {
  const res = await request("post", "/request-return", { orderId, reason });
  return res.data;
};

/* ----------------------------------------------------------
   SELLER CONFIRM RETURN
---------------------------------------------------------- */
export const confirmReturn = async (orderId) => {
  const res = await request("post", "/confirm-return", { orderId });
  return res.data;
};

/* ----------------------------------------------------------
   EXTEND RENTAL
---------------------------------------------------------- */
export const extendRental = async (orderId, extraDays) => {
  const res = await request("post", "/extend-rental", { orderId, extraDays });
  return res.data;
};

/* ----------------------------------------------------------
   GET BUYER ORDERS
---------------------------------------------------------- */
export const getMyOrders = async () => {
  const res = await request("get", "/my-orders");
  return res.data;
};

/* ----------------------------------------------------------
   GET SELLER ORDERS
---------------------------------------------------------- */
export const getSellerOrders = async () => {
  const res = await request("get", "/seller-orders");
  return res.data;
};

/* ----------------------------------------------------------
   MARK SELLER VIEWED POPUP
---------------------------------------------------------- */
export const markSellerViewed = async (orderId) => {
  const res = await request("post", "/seller-viewed", { orderId });
  return res.data;
};