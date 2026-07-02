import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api, { ASSET_URL } from "../api/axios.js";
import Spinner from "../components/Spinner.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);

  const load = () => {
    setLoading(true);
    api
      .get(`/users/${username}`)
      .then((res) => {
        setData(res.data);
        setIsFollowing(res.data.isFollowing);
        setFollowersCount(res.data.followersCount);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  const toggleFollow = async () => {
    const res = await api.post(`/users/${data.user._id}/follow`);
    setIsFollowing(res.data.following);
    setFollowersCount(res.data.followersCount);
  };

  if (loading) return <Spinner full />;
  if (!data) return <p className="text-center py-16">User not found.</p>;

  const { user, posts, followingCount } = data;
  const isOwnProfile = currentUser?.username === user.username;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-8 sm:gap-14 mb-8">
        <img
          src={user.avatar ? `${ASSET_URL}${user.avatar}` : "/avatar-placeholder.svg"}
          className="h-20 w-20 sm:h-32 sm:w-32 rounded-full object-cover bg-gray-200 shrink-0"
          alt={user.username}
        />
        <div>
          <div className="flex items-center gap-4 mb-3 flex-wrap">
            <h1 className="text-xl">{user.username}</h1>
            {isOwnProfile ? (
              <Link to="/profile/edit" className="btn-outline">
                Edit profile
              </Link>
            ) : (
              <button
                onClick={toggleFollow}
                className={isFollowing ? "btn-outline" : "btn-primary"}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            )}
          </div>
          <div className="flex gap-6 text-sm mb-3">
            <span>
              <strong>{posts.length}</strong> posts
            </span>
            <span>
              <strong>{followersCount}</strong> followers
            </span>
            <span>
              <strong>{followingCount}</strong> following
            </span>
          </div>
          {user.fullName && <p className="text-sm font-semibold">{user.fullName}</p>}
          {user.bio && <p className="text-sm whitespace-pre-line">{user.bio}</p>}
        </div>
      </div>

      <div className="border-t border-line pt-4">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500 py-16">No posts yet.</p>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            {posts.map((post) => (
              <Link
                key={post._id}
                to={`/post/${post._id}`}
                className="aspect-square overflow-hidden bg-gray-100"
              >
                <img
                  src={`${ASSET_URL}${post.image}`}
                  alt={post.caption}
                  className="w-full h-full object-cover"
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
