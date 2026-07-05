import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/eventCard.css";

function EventCard({ event }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favoriteEvents") || "[]"
    );

    const alreadyFavorite = savedFavorites.some(
      (favoriteEvent) => favoriteEvent.id === event.id
    );

    setIsFavorite(alreadyFavorite);
  }, [event.id]);

  const getStatusColor = () => {
    switch (event.status) {
      case "Active":
        return "#16A34A";

      case "Past":
        return "#2563EB";

      case "Upcoming":
        return "#FFD43B";

      default:
        return "gray";
    }
  };

  function handleFavorite() {
    const savedFavorites = JSON.parse(
      localStorage.getItem("favoriteEvents") || "[]"
    );

    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = savedFavorites.filter(
        (favoriteEvent) => favoriteEvent.id !== event.id
      );
    } else {
      updatedFavorites = [...savedFavorites, event];
    }

    localStorage.setItem("favoriteEvents", JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
  }

  return (
    <div className="event-card">
      <button
        type="button"
        className={`favorite-button ${isFavorite ? "favorite-active" : ""}`}
        onClick={handleFavorite}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? "♥" : "♡"}
      </button>

      <img src={event.image} alt={event.name} />

      <div className="event-content">
        <h2>{event.name}</h2>

        <p>📅 {event.date}</p>

        <p>📍 {event.location}</p>

        <span
          className="status"
          style={{
            backgroundColor: getStatusColor(),
            color: event.status === "Upcoming" ? "#000" : "#fff",
          }}
        >
          {event.status}
        </span>

        <button onClick={() => navigate(`/events/${event.id}`)}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default EventCard;