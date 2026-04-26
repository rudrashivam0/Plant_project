import express from "express";
import axios from "axios";
import { protect } from "../middlewares/authMiddleware.js";
import { mlQuotaCheck } from "../middlewares/mlQuota.js";
import multer from "multer";
import FormData from "form-data";

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

// ML FASTAPI BASE URL (public URL since MERN + ML are separate projects)
const USE_LOCAL = true;

const ML_SERVICE_URL = USE_LOCAL
  ? "http://127.0.0.1:8000"
  : "https://plantify-web-ml-production.up.railway.app";
// -------------------
// 🌾 CROP PREDICTION
// -------------------
router.post("/crop", protect, mlQuotaCheck, async (req, res) => {
  try {
    const fastApiResponse = await axios.post(
      `${ML_SERVICE_URL}/predict_crop`,
      { values: req.body.values }
    );

    return res.json(fastApiResponse.data);

  } catch (error) {
    console.error("Crop Prediction Error:", error.response?.data || error.message);
    return res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || error.message,
    });
  }
});

// ---------------------------
// 🥔 POTATO DISEASE PREDICTION
// ---------------------------
router.post("/potato", protect, mlQuotaCheck, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const formData = new FormData();
    formData.append("image", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    const fastApiResponse = await axios.post(
      `${ML_SERVICE_URL}/predict_potato`,
      formData,
      { headers: formData.getHeaders() }
    );

    return res.json(fastApiResponse.data);

  } catch (error) {
    console.error("Potato Prediction Error:", error.response?.data || error.message);
    return res.status(error.response?.status || 500).json({
      error: error.response?.data?.detail || error.message
    });
  }
});

export default router;
