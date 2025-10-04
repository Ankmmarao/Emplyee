import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import axios from "axios";

const TeamCalendar = () => {
  const [date, setDate] = useState(new Date());
  const [title, setTitle] = useState("");
  const [events, setEvents] = useState([]);

  // Fetch events from backend
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events"); // backend endpoint
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Add new event
  const addEvent = async () => {
    if (!title) return;
    try {
      const newEvent = { title, date };
      await axios.post("http://localhost:5000/api/events", newEvent);
      setTitle("");
      fetchEvents(); // refresh list
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  return (
    <div className="team-calendar">
      <h2>📅 Team Calendar / Events</h2>

      <Calendar
        onChange={setDate}
        value={date}
      />

      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addEvent}>Add Event</button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {events.map((e) => (
          <li key={e._id}>
            {new Date(e.date).toLocaleDateString()} - {e.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeamCalendar;
