import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", fullName: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas px-4">
      <div className="w-full max-w-sm">
        <div className="card px-8 py-10 text-center">
          <h1 className="font-display text-5xl mb-2">Pixelgram</h1>
          <p className="text-gray-500 text-sm mb-6">Sign up to see photos from your friends.</p>
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <input
              className="input"
              name="fullName"
              placeholder="Full name"
              value={form.fullName}
              onChange={handleChange}
            />
            <input
              className="input"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />
            <input
              className="input"
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              className="input"
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            {error && <p className="text-danger text-sm">{error}</p>}
            <button type="submit" className="btn-primary w-full !py-2 mt-2" disabled={loading}>
              {loading ? "Signing up..." : "Sign up"}
            </button>
          </form>
        </div>
        <div className="card px-8 py-4 mt-3 text-center text-sm">
          Have an account?{" "}
          <Link to="/login" className="text-accent font-semibold">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
