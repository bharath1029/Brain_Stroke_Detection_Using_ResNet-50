import "./About.css";
import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="about-container">

      {/* HERO SECTION */}
      <section className="about-hero">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Brain Stroke AI
        </motion.h1>

        <p>
          AI-powered medical system designed to assist in rapid and accurate
          stroke detection from CT scan images using advanced deep learning models.
        </p>
      </section>

      {/* CARDS */}
      <section className="about-content">

        <motion.div className="about-card" whileHover={{ scale: 1.05 }}>
          <h3>🎯 Our Mission</h3>
          <p>
            Enable early stroke detection through AI-driven insights, helping
            healthcare professionals save lives and improve patient outcomes.
          </p>
        </motion.div>

        <motion.div className="about-card" whileHover={{ scale: 1.05 }}>
          <h3>⚙️ Technology</h3>
          <ul>
            <li>ResNet50 + SqueezeNet Hybrid Model</li>
            <li>Grad-CAM Explainability</li>
            <li>Django REST API</li>
            <li>React + Modern UI</li>
          </ul>
        </motion.div>

        <motion.div className="about-card" whileHover={{ scale: 1.05 }}>
          <h3>🚀 Features</h3>
          <ul>
            <li>Real-time prediction</li>
            <li>Heatmap visualization</li>
            <li>Prediction history</li>
            <li>Secure authentication</li>
          </ul>
        </motion.div>

      </section>

    </div>
  );
}