import { Bar, Pie } from "react-chartjs-2";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import { motion } from "framer-motion";

import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Dashboard() {

  const [stats, setStats] = useState({
    total: 0,
    stroke: 0,
    normal: 0
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://127.0.0.1:8000/api/dashboard/",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStats(res.data);

      } catch (err) {
        console.error("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const barData = {
    labels: ["Stroke", "No Stroke"],
    datasets: [
      {
        label: "Cases",
        data: [stats.stroke, stats.normal],
        backgroundColor: ["#ef4444", "#22c55e"],
        borderRadius: 12,
      }
    ]
  };

  const pieData = {
    labels: ["Stroke", "No Stroke"],
    datasets: [
      {
        data: [stats.stroke, stats.normal],
        backgroundColor: ["#ef4444", "#22c55e"],
      }
    ]
  };

  return (
    <div className="dashboard-page">

      <aside className="sidebar">
        <h2>🧠 Admin Panel</h2>
        <ul>
          <li>Dashboard</li>
          <li>Predictions</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </aside>

      <main className="dashboard-content">

        <h1>Analytics Overview</h1>

        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats">

              <motion.div className="card">
                <h3>Total Cases</h3>
                <p>{stats.total}</p>
              </motion.div>

              <motion.div className="card stroke">
                <h3>Stroke Cases</h3>
                <p>{stats.stroke}</p>
              </motion.div>

              <motion.div className="card normal">
                <h3>Normal Cases</h3>
                <p>{stats.normal}</p>
              </motion.div>

            </div>

            {/* Charts */}
            <div className="charts-container">

              <div className="chart-box">
                <h3>Bar Analysis</h3>
                <Bar data={barData} />
              </div>

              <div className="chart-box">
                <h3>Distribution</h3>
                <Pie data={pieData} />
              </div>
              <input
  type="date"
  className="date-filter"
/>

            </div>
          </>
        )}

      </main>
    </div>
  );
}