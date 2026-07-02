import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { ASSET_URL } from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const EditProfile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState(user.fullName || "");
  const [bio, setBio] = useState(user.bio || "");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(user.avatar ? `${ASSET_URL}${user.avatar}` : null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      formData.append("bio", bio);
      if (file) formData.append("avatar", file);

      const res = await api.put("/users/profile/me", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      updateUser(res.data.user);
      navigate(`/profile/${user.username}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="card p-6">
        <h1 className="text-lg font-semibold mb-4">Edit profile</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex items-center gap-4 cursor-pointer w-fit">
            <img
              src={preview || "/avatar-placeholder.svg"}
              className="h-16 w-16 rounded-full object-cover bg-gray-200"
              alt="avatar preview"
            />
            <span className="text-accent text-sm font-semibold">Change photo</span>
            <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </label>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Full name</label>
            <input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Bio</label>
            <textarea
              className="input resize-none"
              rows={3}
              maxLength={150}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          {error && <p className="text-danger text-sm">{error}</p>}
          <button type="submit" className="btn-primary w-full !py-2" disabled={loading}>
            {loading ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
