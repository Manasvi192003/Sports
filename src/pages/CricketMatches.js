import { useEffect, useState } from "react";
import api from "../api";
import MatchRow from "../components/MatchRow";

export default function CricketMatches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    api.get("/cricket").then(res => setMatches(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-8">
      <h1 className="text-2xl font-bold mb-6">🏏 Cricket Matches</h1>

      <MatchRow
        title="All Cricket Matches"
        matches={matches}
        showTime
      />
    </div>
  );
}
