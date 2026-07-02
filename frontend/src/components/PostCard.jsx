import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, MessageCircle, Trash2 } from "lucide-react";
import api, { ASSET_URL } from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const PostCard = ({ post, onDelete }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(post.likes.includes(user?._id));
  const [likesCount, setLikesCount] = useState(post.likes.length);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState("");
  const [showAllComments, setShowAllComments] = useState(false);

  const toggleLike = async () => {
    setLiked((prev) => !prev);
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
    try {
      const res = await api.post(`/posts/${post._id}/like`);
      setLiked(res.data.liked);
      setLikesCount(res.data.likesCount);
    } catch {
      setLiked((prev) => !prev);
      setLikesCount((prev) => (liked ? prev + 1 : prev - 1));
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const res = await api.post(`/posts/${post._id}/comments`, { text: commentText });
    setComments((prev) => [res.data.comment, ...prev]);
    setCommentText("");
  };

  const removePost = async () => {
    if (!confirm("Delete this post?")) return;
    await api.delete(`/posts/${post._id}`);
    onDelete?.(post._id);
  };

  const visibleComments = showAllComments ? comments : comments.slice(0, 2);

  return (
    <article className="card mb-6">
      <div className="flex items-center justify-between px-3 py-2.5">
        <Link to={`/profile/${post.author.username}`} className="flex items-center gap-2">
          <img
            src={post.author.avatar ? `${ASSET_URL}${post.author.avatar}` : "/avatar-placeholder.svg"}
            className="h-8 w-8 rounded-full object-cover bg-gray-200"
            alt={post.author.username}
          />
          <span className="text-sm font-semibold">{post.author.username}</span>
        </Link>
        {user?._id === post.author._id && (
          <button onClick={removePost} className="text-gray-400 hover:text-danger" title="Delete post">
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <img src={`${ASSET_URL}${post.image}`} alt={post.caption} className="w-full aspect-square object-cover" />

      <div className="px-3 pt-2 flex items-center gap-4">
        <button onClick={toggleLike} aria-label="Like post">
          <Heart size={24} className={liked ? "fill-danger stroke-danger" : "stroke-ink"} />
        </button>
        <MessageCircle size={24} />
      </div>

      <div className="px-3 pt-1 pb-1 text-sm font-semibold">
        {likesCount} {likesCount === 1 ? "like" : "likes"}
      </div>

      {post.caption && (
        <div className="px-3 pb-1 text-sm">
          <span className="font-semibold mr-1">{post.author.username}</span>
          {post.caption}
        </div>
      )}

      {comments.length > 2 && !showAllComments && (
        <button
          onClick={() => setShowAllComments(true)}
          className="px-3 text-sm text-gray-500 mb-1 text-left"
        >
          View all {comments.length} comments
        </button>
      )}

      <div className="px-3 pb-1 space-y-0.5">
        {visibleComments
          .slice()
          .reverse()
          .map((c) => (
            <div key={c._id} className="text-sm">
              <span className="font-semibold mr-1">{c.author.username}</span>
              {c.text}
            </div>
          ))}
      </div>

      <form onSubmit={submitComment} className="flex items-center border-t border-line px-3 py-2 gap-2">
        <input
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          placeholder="Add a comment..."
          className="flex-1 text-sm focus:outline-none"
        />
        <button
          type="submit"
          disabled={!commentText.trim()}
          className="text-accent text-sm font-semibold disabled:opacity-40"
        >
          Post
        </button>
      </form>
    </article>
  );
};

export default PostCard;
