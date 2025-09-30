import React, { useState, useEffect } from "react";

export default function TopActors({ onSelect }) {
  const [actors, setActors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/top5-actors")
      .then(res => res.json())
      .then(setActors)
      .catch((err) =>console.error("Error retrieving top 5 actors.", err));
  }, []);

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {actors.map(a => (
        <div key={a.actor_id} onClick={() => onSelect(a.actor_id)} style={{ border: "1px solid #0f8dd1ff", padding: "5px", cursor: "pointer" }}>
          {a.first_name} {a.last_name} ({a.rentals} rentals)
        </div>
      ))}
    </div>
  );
}
