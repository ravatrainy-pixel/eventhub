import api from "./api";

// GET all events
export const getEvents = () => api.get("/events");

// GET single event
export const getEventById = (id) => api.get(`/events/${id}`);

// CREATE event
export const createEvent = (data) => api.post("/events", data);

// UPDATE event
export const updateEvent = (id, data) => api.put(`/events/${id}`, data);

// DELETE event
export const deleteEvent = (id) => api.delete(`/events/${id}`);