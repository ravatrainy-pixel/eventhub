import { useEffect, useMemo, useState } from "react";
import EventCard from "./EventCard";
import SearchBar from "./SearchBar";
import api from "../services/axiosInterceptor";
import "../styles/eventList.css";

function EventList() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await api.get("/events");
        setEvents(response.data);
      } catch (err) {
        console.error("Failed to load events:", err);
        setError("Failed to load events.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const eventsWithStatus = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return events.map((event) => {
      const eventDate = new Date(event.date);
      eventDate.setHours(0, 0, 0, 0);

      let eventStatus = "Active";

      if (eventDate > today) {
        eventStatus = "Upcoming";
      } else if (eventDate < today) {
        eventStatus = "Past";
      }

      return {
        ...event,
        status: eventStatus,
      };
    });
  }, [events]);

  const categories = useMemo(() => {
    const uniqueCategories = events
      .map((event) => event.category)
      .filter(Boolean);

    return ["All", ...new Set(uniqueCategories)];
  }, [events]);

  const filteredEvents = eventsWithStatus.filter((event) => {
    const matchesSearch = event.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    const matchesStatus =
      status === "All" || event.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (loading) {
    return <h2 className="section-title">Loading Events...</h2>;
  }

  if (error) {
    return <h2 className="section-title">{error}</h2>;
  }

  return (
    <section className="container">
      <h1 className="section-title">All Events</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="filters">
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All Categories" : item}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Active">Active</option>
          <option value="Past">Past</option>
        </select>
      </div>

      <div className="event-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <h2>No Events Found</h2>
        )}
      </div>
    </section>
  );
}

export default EventList;