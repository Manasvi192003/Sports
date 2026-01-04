import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";
import MatchCard from "../components/MatchCard";
import Navbar from "../components/Navbar";

export default function SportMatches() {
  const { sport } = useParams();
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    api
      .get("/matches", { params: { sport } })
      .then(res => setMatches(res.data));
  }, [sport]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Navbar />

      <div className="px-8 py-6">
        <h1 className="text-2xl font-bold capitalize mb-6">
          {sport} Matches
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {matches.map(match => (
            <MatchCard
              key={match.id}
              match={{
                ...match,
                image: `http://localhost:5000/images/${match.image}`
              }}
              showTime
              showFavorite
            />
          ))}
        </div>
      </div>
    </div>
  );
}
