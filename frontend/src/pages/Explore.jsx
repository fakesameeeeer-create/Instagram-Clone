import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle } from "lucide-react";
import api, { ASSET_URL } from "../api/axios.js";
import Spinner from "../components/Spinner.jsx";

const Explore = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/posts/explore")
      .then((res) => setPosts(res.data.posts))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 py-16">No posts yet. Be the first to share one!</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 sm:gap-2">
          {posts.map((post) => (
            <Link
              key={post._id}
              to={`/post/${post._id}`}
              className="relative group aspect-square overflow-hidden bg-gray-100"
            >
              <img
                src={`${ASSET_URL}${post.image}`}
                alt={post.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center gap-4 text-white opacity-0 group-hover:opacity-100">
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Heart size={18} className="fill-white" /> {post.likes.length}
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <MessageCircle size={18} className="fill-white" /> {post.comments.length}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Explore;
