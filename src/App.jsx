import React, { useState } from "react";
import "./App.css";

const events = [
  { date: "2025-10-15", title: "Meeting with Team", description: "Discuss project progress" },
  { date: "2025-10-18", title: "Doctor Appointment", description: "Regular checkup" },
  { date: "2025-10-20", title: "Birthday Party", description: "Friend's birthday celebration" },
];

function App() {
  const [selectedDate, setSelectedDate] = useState(null);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const formatDate = (day) => {
    const m = month + 1 < 10 ? `0${month + 1}` : month + 1;
    const d = day < 10 ? `0${day}` : day;
    return `${year}-${m}-${d}`;
  };

  const selectedEvents = events.filter(event => event.date === selectedDate);

  return (
    <div className="app-container">
      <h2>Calendar - {today.toLocaleString("default", { month: "long" })} {year}</h2>
      <div className="calendar-grid">
        {calendarDays.map(day => {
          const fullDate = formatDate(day);
          const isSelected = fullDate === selectedDate;
          const hasEvent = events.some(event => event.date === fullDate);

          return (
            <div
              key={day}
              className={`calendar-day ${isSelected ? "selected" : ""} ${hasEvent ? "has-event" : ""}`}
              onClick={() => setSelectedDate(fullDate)}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="event-details">
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            selectedEvents.map((event, index) => (
              <div key={index} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            ))
          ) : (
            <p>No events for this date.</p>
          )
        ) : (
          <p>Please select a date to see events.</p>
        )}
      </div>
    </div>
  );
}

export default App;
