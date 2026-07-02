import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import { ASSET_URL } from "../api/axios.js";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (!value.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }
    const res = await api.get(`/users/search?q=${encodeURIComponent(value)}`);
    setResults(res.data.users);
    setShowResults(true);
  };

  const goToProfile = (username) => {
    setQuery("");
    setShowResults(false);
    navigate(`/profile/${username}`);
  };

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-line">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 h-14">
        <Link to="/" className="font-display text-3xl leading-none select-none">
          Pixelgram
        </Link>

        <div className="relative hidden sm:block">
          <input
            value={query}
            onChange={handleSearch}
            onFocus={() => query && setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 150)}
            placeholder="Search"
            className="input !bg-gray-100 w-56"
          />
          {showResults && results.length > 0 && (
            <div className="absolute mt-1 w-full card shadow-lg max-h-72 overflow-y-auto">
              {results.map((u) => (
                <button
                  key={u._id}
                  onMouseDown={() => goToProfile(u.username)}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-left"
                >
                  <img
                    src={u.avatar ? `${ASSET_URL}${u.avatar}` : "/avatar-placeholder.svg"}
                    className="h-8 w-8 rounded-full object-cover bg-gray-200"
                    alt={u.username}
                  />
                  <span className="text-sm font-medium">{u.username}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link to="/">Feed</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/create">Create</Link>
          {user && (
            <Link to={`/profile/${user.username}`} className="flex items-center">
              <img
                src={user.avatar ? `${ASSET_URL}${user.avatar}` : "/avatar-placeholder.svg"}
                className="h-7 w-7 rounded-full object-cover bg-gray-200 border border-line"
                alt={user.username}
              />
            </Link>
          )}
          <button onClick={logout} className="btn-outline">
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
