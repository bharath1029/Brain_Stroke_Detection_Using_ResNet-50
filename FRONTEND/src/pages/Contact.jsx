import "./Contact.css";
import { useState } from "react";
import React from "react";
import { motion } from "framer-motion";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = () => {
    alert("Message sent successfully!");
  };

  return (
    <div className="contact-container">

      {/* HERO */}
      <section className="contact-hero">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Contact Us
        </motion.h1>

        <p>
          Have questions or feedback? Reach out to us and our team will get back to you.
        </p>
      </section>

      {/* MAIN GRID */}
      <div className="contact-grid">

        {/* LEFT INFO */}
        <motion.div
          className="contact-info"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h3>📞 Get in Touch</h3>

          <p><strong>Email:</strong> support@brainstrokeai.com</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
          <p><strong>Location:</strong> Hyderabad, India</p>

          <div className="contact-highlight">
            <p>
              Our AI-powered system helps doctors detect strokes faster and
              more accurately.
            </p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="contact-form"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >

          <input
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Your Email"
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            onChange={handleChange}
          />

          <button onClick={submitForm}>
            Send Message
          </button>

        </motion.div>

      </div>

    </div>
  );
}