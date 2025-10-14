import React, { useState } from "react";

import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import CustomerPage from "./pages/CustomerPage";
import FilmPage from "./pages/FilmPage";

import TopFilms from "./components/TopFilms";
import TopActors from "./components/TopActors";

import FilmDetails from "./components/FilmDetails";
import ActorDetails from "./components/ActorDetails";


export default function App() {
  const [filmId, setFilmId] = useState(null);
  const [actorId, setActorId] = useState(null);

  return (
    
   <Router>
  <div style={{  width: "100%", height: "100vh" }}>
    <h1>J.O.A. Movie Database</h1>

    <nav style={{ marginBottom: "20px"}}>
      <Link to="/films" style={{ marginRight: "35px" }}>Films Page</Link>
      <Link to="/customers"style={{ marginRight: "35px" }}>Customer's Page</Link>
      <Link to="/">Back to Home</Link>
    </nav>

    <Routes>
  <Route
    path="/"
    element={
      <>
        <section>
          <h2>Top 5 Films</h2>
          <TopFilms onSelect={setFilmId} />
        </section>
        <section>
          <h2>Top 5 Actors</h2>
          <TopActors onSelect={setActorId} />
        </section>
      </>
    }
  />
  <Route path="/films" element={<FilmPage onSelect={setFilmId} />} />
  <Route path="/customers" element={<CustomerPage />} />
</Routes>

    {filmId && <FilmDetails filmId={filmId} onClose={() => setFilmId(null)} />}
    {actorId && <ActorDetails actorId={actorId} onClose={() => setActorId(null)} />}
  </div>
</Router>
    
  );
}

