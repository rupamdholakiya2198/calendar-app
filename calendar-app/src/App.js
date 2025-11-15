import React from "react";
import Calendar from "./components/Calendar/Calendar";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <Calendar date={new Date("2022-10-03")} />
      {/* <Calendar date={new Date("2020-03-23")} /> */}
    </div>
  );
}
