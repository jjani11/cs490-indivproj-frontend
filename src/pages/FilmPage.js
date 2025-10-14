import React, { useEffect, useState } from "react";
import FilmSearch from "../components/FilmSearch";

export default function FilmPage({ onSelect }) {
  const base_url = "http://127.0.0.1:5000/api";
  const [films, setFilms] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [customerID, setCustomerId] = useState("");

  // Fetch films based on search
  useEffect(() => {
    async function loadFilms() {
      const res = await fetch(`${base_url}/films?q=${search}`);
      const data = await res.json();
      setFilms(data);
    }
    loadFilms();
  }, [search]);

  // Fetch film details including inventory_id
  async function vwFilmDetails(id) {
    const res = await fetch(`${base_url}/film/${id}`);
    const data = await res.json();
    setSelectedFilm(data);
  }

  // Rent a film using inventory_id from backend
  async function RentFilm() {
    if (!selectedFilm || !customerID) return alert("Select Film and enter Customer ID.");
    if (!selectedFilm.inventory_id) return alert("No inventory available for this film.");

    const res = await fetch(`${base_url}/rent`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_id: customerID,
        inventory_id: selectedFilm.inventory_id, // ✅ now comes from backend
        staff_id: 1
      }),
    });

    if (res.ok) {
      alert("Film successfully rented.");
      setCustomerId("");
    } else {
      alert("Film rent failed.");
    }
  }

  return (
    <div>
      <h1>Films</h1>
      <input
        placeholder="Search film, actor, or genre"
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {films.map((f) => (
          <li key={f.film_id}>
            {f.title} ({f.release_year}) - 
            <button onClick={() => vwFilmDetails(f.film_id)}>View</button>
          </li>
        ))}
      </ul>

      {selectedFilm && (
        <div>
          <h2>{selectedFilm.title}</h2>
          <p>Genre: {selectedFilm.categories}</p>
          <p>Actors: {selectedFilm.actors}</p>

          <h3>Rent this Film</h3>
          <input
            placeholder="Enter Customer ID"
            value={customerID}
            onChange={(e) => setCustomerId(e.target.value)}
          />
          <button onClick={RentFilm}>Rent</button>
        </div>
      )}

      <h4>Film Search</h4>
      <section>
        <h5>Search Films</h5>
        <FilmSearch onSelect={onSelect} />
      </section>
    </div>
  );
}
