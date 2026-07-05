import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/axiosInterceptor";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (error) {
        console.error("Failed to load event:", error);
        alert("Failed to load event.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  async function handleDelete() {
    const shouldDelete = window.confirm(
      `Are you sure you want to delete "${event.name}"?`
    );

    if (!shouldDelete) {
      return;
    }

    try {
      setDeleting(true);

      await api.delete(`/events/${id}`);

      alert("Event deleted successfully.");
      navigate("/events");
    } catch (error) {
      console.error("Failed to delete event:", error);
      alert("Failed to delete event.");
      setDeleting(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="container" style={{ minHeight: "60vh", paddingTop: "40px" }}>
          <h2>Loading event...</h2>
        </main>
        <Footer />
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Navbar />
        <main className="container" style={{ minHeight: "60vh", paddingTop: "40px" }}>
          <h2>Event not found.</h2>
          <Link to="/events">Back to Events</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main
        className="container"
        style={{
          maxWidth: "900px",
          margin: "40px auto",
          minHeight: "60vh",
        }}
      >
        <img
          src={event.image}
          alt={event.name}
          style={{
            width: "100%",
            height: "420px",
            objectFit: "cover",
            borderRadius: "12px",
          }}
        />

        <h1 style={{ marginTop: "20px" }}>{event.name}</h1>

        <p>
          <strong>Date:</strong> {event.date}
        </p>

        <p>
          <strong>Location:</strong> {event.location}
        </p>

        <p>
          <strong>Category:</strong> {event.category}
        </p>

        <p style={{ marginTop: "20px" }}>{event.description}</p>

        <div
          style={{
            marginTop: "30px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <button onClick={() => navigate(`/edit-event/${event.id}`)}>
            Edit Event
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            style={{
              backgroundColor: "White",
              color: "black",
            }}
          >
            {deleting ? "Deleting..." : "Delete Event"}
          </button>

          <Link to="/events">
            <button type="button">Back to Events</button>
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default EventDetails;