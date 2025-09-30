import React, { useState } from "react";
import TopFilms from "./components/TopFilms";
import TopActors from "./components/TopActors";
import FilmSearch from "./components/FilmSearch";
import FilmDetails from "./components/FilmDetails";
import ActorDetails from "./components/ActorDetails";

export default function App() {
  const [filmId, setFilmId] = useState(null);
  const [actorId, setActorId] = useState(null);

  return (
    <div style={{ padding: "20px", fontFamily: "Cantarell" }}>
      <h1>John's Movie Database Page</h1>

      <section>
        <h2>Top 5 Films</h2>
        <TopFilms onSelect={setFilmId} />
      </section>

      <section>
        <h2>Top 5 Actors</h2>
        <TopActors onSelect={setActorId} />
      </section>

      <section>
        <h2>Search Films</h2>
        <FilmSearch onSelect={setFilmId} />
      </section>

      {filmId && <FilmDetails filmId={filmId} onClose={() => setFilmId(null)} />}
      {actorId && <ActorDetails actorId={actorId} onClose={() => setActorId(null)} />}
    </div>
  );
}

