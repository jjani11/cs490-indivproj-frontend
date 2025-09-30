import React, { useState, useEffect } from "react";

export default function TopFilms({ onSelect }) {
  const [films, setFilms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/top5-rented-films")
      .then(res => res.json())
      .then(setFilms)
      .catch((err) =>console.error("Error fetching top films.", err));
  }, []);

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {films.map(f => (
        <div key={f.film_id} onClick={() => onSelect(f.film_id)} style={{ border: "1px solid #1158d3ff", padding: "5px", cursor: "pointer" }}>
          {f.title} ({f.rental_count} rentals)
        </div>
      ))}
    </div>
  );
}
