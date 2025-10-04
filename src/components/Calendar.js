import React, { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';

const TeamCalendar = () => {
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date());
  const [title, setTitle] = useState("");

  const addEvent = () => {
    if(title){
      setEvents([...events, { date, title }]);
      setTitle("");
    }
  };

  return (
    <div>
      <h2>Team Calendar / Events</h2>
      <Calendar onChange={setDate} value={date} />
      <input placeholder="Event Title" value={title} onChange={e => setTitle(e.target.value)} />
      <button onClick={addEvent}>Add Event</button>
      <ul>
        {events.map((e, i) => <li key={i}>{e.date.toDateString()} - {e.title}</li>)}
      </ul>
    </div>
  );
};

export default TeamCalendar;
