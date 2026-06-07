import React, { useState } from "react";

function Actions() {
  const [message, setMessage] = useState("");
  const [bgColor, setBgColor] = useState("white");
  const [textColor, setTextColor] = useState("black");

  return (
    <section className="card section-card action-card" style={{ backgroundColor: bgColor, transition: "background-color 0.3s ease" }}>
      <div className="section-header">
        <h2
          className="action-title"
          style={{ color: textColor }}
          onMouseOver={() => setTextColor("#ef476f")}
          onMouseOut={() => setTextColor("#073b4c")}
        >
          Interactive Buttons App
        </h2>
        <p className="section-subtitle">Try the buttons and enjoy instant visual feedback.</p>
      </div>

      <p className="action-message">{message || "Click a button to see a message or change the theme."}</p>

      <div className="button-group">
        <button className="primary-btn" onClick={() => setMessage("Hello! You clicked Show Message")}>Show Message</button>
        <button className="secondary-btn" onClick={() => setBgColor(bgColor === "white" ? "#def7ff" : "white")}>Change Background</button>
        <button className="tertiary-btn" onClick={() => alert("Button Clicked!")}>Show Alert</button>
      </div>
    </section>
  );
}

export default Actions;