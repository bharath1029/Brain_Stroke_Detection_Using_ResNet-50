import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";
import "./History.css";
import { motion } from "framer-motion";

function History() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

  const fetchHistory = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/api/history/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchHistory();

}, []);

  return (
    <div className="history-page">
      <div className="history-wrapper">
        <motion.h1
          className="history-title"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          📜 Prediction History
        </motion.h1>

        <p className="history-subtitle">
          View all previous stroke prediction results with Grad-CAM heatmaps.
        </p>

        {loading ? (
          <div className="history-loading">Loading prediction history...</div>
        ) : data.length === 0 ? (
          <div className="history-empty">
            <h3>No prediction history found</h3>
            <p>Your previous stroke analysis results will appear here.</p>
          </div>
        ) : (
          <div className="history-grid">
  {data.map((item, index) => (
    <motion.div
      className="history-card"
      key={index}
      whileHover={{ scale: 1.03 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="history-image-box">
        <img src={item.gradcam} alt="GradCAM" />
      </div>

      <div className="history-card-body">

        <span className={`badge ${item.label === "Stroke" ? "red" : "green"}`}>
          {item.label}
        </span>

        <h3>{item.label}</h3>

        <p className="date">{item.created_at}</p>

      </div>
    </motion.div>
  ))}
</div>
        )}
      </div>
    </div>
  );
}

export default History;