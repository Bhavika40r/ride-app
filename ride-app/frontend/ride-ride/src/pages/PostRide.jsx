import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import { API_BASE, getAuthHeaders } from "../utils/api";

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "8px 12px",
  marginTop: "4px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#3C3489",
  color: "white",
  border: "none",
  borderRadius: "6px",
  fontSize: "15px",
  cursor: "pointer",
};

export default function PostRide() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seats: "",
    price: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post(`${API_BASE}/rides/create`, form, {
        headers: getAuthHeaders(),
      });

      navigate("/my-rides");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/");
        return;
      }
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "2rem auto", padding: "0 1rem" }}>
      <NavBar />

      <h2>Post a Ride</h2>

      {error && (
        <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>From</label>
          <input
            name="from"
            value={form.from}
            onChange={handleChange}
            placeholder="e.g. Delhi"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>To</label>
          <input
            name="to"
            value={form.to}
            onChange={handleChange}
            placeholder="e.g. Agra"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Time</label>
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Available Seats</label>
          <input
            type="number"
            name="seats"
            value={form.seats}
            onChange={handleChange}
            placeholder="e.g. 3"
            min="1"
            max="8"
            required
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "1.5rem" }}>
          <label>Price per seat (₹)</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="e.g. 500"
            min="0"
            required
            style={inputStyle}
          />
        </div>

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Posting..." : "Post Ride"}
        </button>
      </form>
    </div>
  );
}
