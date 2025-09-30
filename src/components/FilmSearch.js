import React, { useState } from "react";

export default function FilmSearch({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const search = () => {
    fetch(`http://localhost:5000/api/films?q=${query}`)
      .then(res => res.json())
      .then(setResults)
      .catch((err) =>console.error("Error searching films:", err));
  };

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search film or actor..." />
      <button onClick={search}>Search</button>
      <div>
        {results.map(f => (
          <div key={f.film_id} onClick={() => onSelect(f.film_id)} style={{ cursor: "pointer" }}>
            {f.title}
          </div>
        ))}
      </div>
    </div>
  );
}
