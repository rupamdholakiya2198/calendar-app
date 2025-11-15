
import React from "react";
import "./Calendar.css";
import { generateCalendarMatrix } from "./calendarUtils";

const dayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export default function Calendar({ date }) {
  const matrix = generateCalendarMatrix(date);

  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();
  const selectedDate = date.getDate();

  return (
    <div className="calendar">
      <div className="calendar-header">
        {month} {year}
      </div>

      <div className="calendar-days">
        {dayLabels.map((d) => (
          <div key={d} className="calendar-day">{d}</div>
        ))}
      </div>

      {matrix.map((week, i) => (
        <div key={i} className="calendar-week">
          {week.map((cell, j) => {
            const active =
              cell.date &&
              cell.date.getDate() === selectedDate &&
              cell.date.getMonth() === date.getMonth();

            return (
              <div
                key={j}
                className={`calendar-cell ${active ? "active" : ""}`}
              >
                {cell.date ? cell.date.getDate() : ""}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
