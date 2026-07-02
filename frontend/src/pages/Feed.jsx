import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { ASSET_URL } from "../api/axios.js";
import PostCard from "../components/PostCard.jsx";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [suggested, setSuggested] = useState([]);

  useEffect(() => {
    api
      .get("/posts/feed")
      .then((res) => setPosts(res.data.posts))
      .finally(() => setLoading(false));
    api.get("/users/suggested").then((res) => setSuggested(res.data.users));
  }, []);

  const handleDelete = (id) => setPosts((prev) => prev.filter((p) => p._id !== id));

  const follow = async (id, username) => {
    await api.post(`/users/${id}/follow`);
    setSuggested((prev) => prev.filter((u) => u._id !== id));
  };

  if (loading) return <Spinner full />;

  return (
    <div className="max-w-5xl mx-auto flex gap-8 px-4 py-6">
      <div className="w-full max-w-md mx-auto sm:mx-0">
        {posts.length === 0 ? (
          <div className="card text-center py-16 px-6">
            <p className="font-semibold mb-1">Your feed is empty</p>
            <p className="text-gray-500 text-sm mb-4">
              Follow some people or share your first post to get started.
            </p>
            <Link to="/explore" className="btn-primary inline-block">
              Explore posts
            </Link>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} onDelete={handleDelete} />)
        )}
      </div>

      <aside className="hidden lg:block w-72 pt-2">
        <div className="flex items-center gap-3 mb-6">
          <img
            src={user.avatar ? `${ASSET_URL}${user.avatar}` : "/avatar-placeholder.svg"}
            className="h-11 w-11 rounded-full object-cover bg-gray-200"
            alt={user.username}
          />
          <div>
            <p className="text-sm font-semibold">{user.username}</p>
            <p className="text-sm text-gray-500">{user.fullName}</p>
          </div>
        </div>

        {suggested.length > 0 && (
          <>
            <p className="text-sm font-semibold text-gray-400 mb-3">Suggested for you</p>
            <div className="space-y-3">
              {suggested.map((u) => (
                <div key={u._id} className="flex items-center justify-between">
                  <Link to={`/profile/${u.username}`} className="flex items-center gap-2">
                    <img
                      src={u.avatar ? `${ASSET_URL}${u.avatar}` : "/avatar-placeholder.svg"}
                      className="h-8 w-8 rounded-full object-cover bg-gray-200"
                      alt={u.username}
                    />
                    <span className="text-sm font-medium">{u.username}</span>
                  </Link>
                  <button
                    onClick={() => follow(u._id, u.username)}
                    className="text-xs text-accent font-semibold"
                  >
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>
    </div>
  );
};

export default Feed;
