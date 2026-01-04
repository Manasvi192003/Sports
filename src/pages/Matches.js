import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import FavoritesCard from "../components/FavoriteCard";
import MatchRow from "../components/MatchRow";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const navigate = useNavigate();

  /* ✅ Fetch homepage data ONLY */
  useEffect(() => {
    fetchMatches();
    fetchFavorites();
  }, []);

  const fetchMatches = async () => {
    const res = await api.get("/matches");
    setMatches(res.data);
  };

  const fetchFavorites = async () => {
    const res = await api.get("/favorites");
    setFavorites(res.data.map(f => f.match_id));
  };

  /* 🔍 ENTER KEY HANDLER */
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const value = search.trim().toLowerCase();

      if (value === "cricket") navigate("/sports/cricket");
      else if (value === "soccer") navigate("/sports/soccer");
      else if (value === "tennis") navigate("/sports/tennis");
      else if (value === "badminton") navigate("/sports/badminton");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* 🔍 SEARCH BAR */}
      <div className="px-8 py-5">
        <input
          type="text"
          placeholder="Search Sports..."
          value={search}
          onFocus={() => setShowFilters(true)}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
          className="w-full md:w-96 px-4 py-3 rounded-lg bg-gray-800 text-white
                     placeholder-gray-400 focus:outline-none focus:ring-2
                     focus:ring-blue-500 transition"
        />

        {/* 🏏 FILTER BUTTONS */}
        {showFilters && (
          <div className="mt-4 flex flex-wrap gap-3">
            {["cricket", "soccer", "tennis", "badminton"].map((sport) => (
              <button
                key={sport}
                onClick={() => navigate(`/sports/${sport}`)}
                className="px-5 py-2 rounded-full bg-gray-800
                           text-gray-300 hover:bg-gray-700 transition"
              >
                {sport.charAt(0).toUpperCase() + sport.slice(1)}
              </button>
            ))}

            <button
              onClick={() => {
                setSearch("");
                setShowFilters(false);
              }}
              className="px-4 py-2 rounded-full bg-gray-700 text-sm"
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {/* ⭐ FAVORITES FEATURE CARD */}
      <FavoritesCard />

      {/* 🟦 CONTINUE WATCHING */}
      <MatchRow
        title="Continue Watching"
        matches={matches.slice(0, 4)}
      />

      {/* 🟦 UPCOMING MATCHES */}
      <MatchRow
        title="Upcoming Matches"
        matches={matches}
        showTime
      />

      {/* 🟦 FAVORITES ROW */}
      <MatchRow
        title="Your Favorites"
        matches={matches.filter(m => favorites.includes(m.id))}
      />
    </div>
  );
}




