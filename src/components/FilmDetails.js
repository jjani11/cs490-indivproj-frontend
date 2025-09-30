import React, { useState, useEffect } from "react";

export default function FilmDetails({ filmId, onClose }) {
  const [film, setFilm] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/film/${filmId}`)
      .then(res => res.json())
      .then(setFilm)
      .catch((err) =>console.error("Error fetching film details:", err));
  }, [filmId]);

  if (!film) return null;

  return (
    <div style={{ position: "fixed", top:0, left:0, right:0, bottom:0, background:"rgba(199, 31, 31, 0.5)", display:"flex", justifyContent:"center", alignItems:"center" }}>
      <div style={{ background:"white", padding:"20px" }}>
        <h2>{film.title}</h2>
        <p>Film Description: {film.description}</p>
        <p>Film ID:{film.film_id}</p>
        <p>Film Release: {film.release_year}</p>
        <p>Film Category: {film.category}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
