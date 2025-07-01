import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    message: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const result = await response.json();
        toast.success(result.message || "Thank you for your feedback!");

        setTimeout(() => {
          navigate("/"); // Redirect to Home page
        }, 3000);
      } else {
        const error = await response.json();
        toast.error(error.detail || "Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong!");
    }

    setFormData({ name: "", email: "", rating: "", message: "" });
  };

  return (
    <div className="feedback-form-container">
      <h2 className="feedback-heading">We value your feedback😊 </h2>
      <form onSubmit={handleSubmit} className="feedback-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
        >
          <option value="">Rate us</option>
          <option value="5">★★★★★ Excellent</option>
          <option value="4">★★★★ Very Good</option>
          <option value="3">★★★ Good</option>
          <option value="2">★★ Fair</option>
          <option value="1">★ Poor</option>
        </select>
        <textarea
          name="message"
          rows="4"
          placeholder="Write your feedback..."
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit">Submit Feedback</button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default Feedback;
