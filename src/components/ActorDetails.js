import React, { useEffect, useState } from "react";

export default function ActorDetails({ actorId, onClose }) {
  const [actor, setActor] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/actors/${actorId}`)
      .then(res => res.json())
      .then(setActor)
      .catch(err => console.error("Error fetching actor details:", err));
  }, [actorId]);

  if (!actor) return "Actor Not Found";

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-96">
        <h2 className="text-xl font-bold mb-2">
          {actor.first_name} {actor.last_name}
        </h2>
        <p className="mb-4"><strong>Films:</strong> {actor.films || "No films listed"}</p>
        <p>(Actor ID: {actor.actor_id})</p>
        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
