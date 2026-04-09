import React from "react";
import UploadCT from "../components/UploadCT";
import "../pages/Home.css";
import brain from "../assets/bg.mp4";

export default function Home() {
  return (
    <div className="hero">

      {/* Background Video */}
      <video autoPlay loop muted playsInline className="video-bg">
        <source src={brain} type="video/mp4" />
      </video>

      {/* Glass Card Content */}
      <div className="glass-card">
        <h1>Brain Stroke Detection</h1>
        <UploadCT />
      </div>

    </div>
  );
}