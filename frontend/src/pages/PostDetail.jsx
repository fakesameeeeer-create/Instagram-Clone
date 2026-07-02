import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios.js";
import PostCard from "../components/PostCard.jsx";
import Spinner from "../components/Spinner.jsx";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/posts/${id}`)
      .then((res) => setPost(res.data.post))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner full />;
  if (!post) return <p className="text-center py-16">Post not found.</p>;

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      <PostCard post={post} onDelete={() => navigate(-1)} />
    </div>
  );
};

export default PostDetail;
