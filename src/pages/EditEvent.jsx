import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/axiosInterceptor";
import "../styles/addEvent.css";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    location: "",
    category: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await api.get(`/events/${id}`);
        const event = response.data;

        setFormData({
          name: event.name || "",
          date: event.date || "",
          location: event.location || "",
          category: event.category || "",
          image: event.image || "",
          description: event.description || "",
        });
      } catch (error) {
        console.error("Failed to load event:", error);
        alert("Failed to load event details.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await api.put(`/events/${id}`, formData);
      alert("Event updated successfully.");
      navigate(`/events/${id}`);
    } catch (error) {
      console.error("Failed to update event:", error);
      alert("Failed to update event.");
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="add-event-container">
          <h1>Loading event...</h1>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="add-event-container">
        <h1>Edit Event</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Event Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label htmlFor="image">Image URL</label>
          <input
            id="image"
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="5"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Event</button>
        </form>
      </main>

      <Footer />
    </>
  );
}

export default EditEvent;