import React, { useState } from "react";
import axios from "axios";
import "./UploadCT.css";
import { motion } from "framer-motion";

export default function UploadCT() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

const handleSubmit = async () => {
  if (!file) {
    alert("Please select a CT scan image first");
    return;
  }
  

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    return;
  }

  try {
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post(
      "http://127.0.0.1:8000/api/predict/",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setResult(res.data);

// 🔥 AUTO REDIRECT TO HISTORY
// setTimeout(() => {
//   window.location.href = "/history";
// }, 1200);

  } catch (error) {
    console.error(error.response?.data || error);

    if (error.response?.status === 401) {
      alert("Unauthorized - Please login again");
    } else {
      alert("Prediction failed");
    }

  } finally {
    setLoading(false);
  }
};

  return (
  <div className="upload-container">
    <div className="main-wrapper">

      {/* LEFT SIDE - Upload Form */}
      <div className="upload-card">

        {/* <h1>Brain Stroke Detection</h1> */}

        <label className="file-upload">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />
          {file ? file.name : "Choose CT Scan Image"}
        </label>

        <button className="predict-btn" onClick={handleSubmit}>
          Predict Stroke
        </button>

        {loading && <div className="spinner"></div>}
      </div>
      {file && (
  <img
    src={URL.createObjectURL(file)}
    alt="preview"
    style={{ width: "200px", marginTop: "10px" }}
  />
)}

      {/* RIGHT SIDE - Result */}
      {result && (
        <motion.div
          className="result-card"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <h2>{result.label}</h2>
          {/* <p>Confidence: {result.confidence}%</p> */}

          <img
            src={result.heatmap_url}
            alt="GradCAM"
            className="heatmap-img"
          />
        </motion.div>
      )}

    </div>
  </div>

  );
}