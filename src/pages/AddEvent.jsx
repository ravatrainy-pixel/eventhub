import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/axiosInterceptor";
import "../styles/addEvent.css";

function AddEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    location: "",
    category: "",
    image: "",
    description: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/events", formData);

      alert("✅ Event Added Successfully!");

      navigate("/events");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to Add Event");
    }
  };

  return (
    <>
      <Navbar />

      <div className="add-event-container">
        <h1>Add New Event</h1>

        <form onSubmit={handleSubmit}>

          <label>Event Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Event Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Enter Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <input
            type="text"
            name="category"
            placeholder="Technology / Music / Sports"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label>Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="Paste Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            rows="5"
            placeholder="Write Event Description..."
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Add Event
          </button>

        </form>
      </div>

      <Footer />
    </>
  );
}

export default AddEvent;