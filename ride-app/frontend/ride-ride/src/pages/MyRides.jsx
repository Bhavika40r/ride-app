import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import { API_BASE, getAuthHeaders } from "../utils/api";

const cardStyle = {
  border: "1px solid #ccc",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
};

const acceptStyle = {
  padding: "8px 16px",
  background: "#2e7d32",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const rejectStyle = {
  padding: "8px 16px",
  background: "#c62828",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default function MyRides() {
  const navigate = useNavigate();
  const [rides, setRides] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const headers = getAuthHeaders();
      const [ridesRes, bookingsRes] = await Promise.all([
        axios.get(`${API_BASE}/rides/my`, { headers }),
        axios.get(`${API_BASE}/bookings/driver`, { headers }),
      ]);
      setRides(ridesRes.data.rides || []);
      setBookings(bookingsRes.data.bookings || []);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/");
        return;
      }
      alert(error.response?.data?.message || "Failed to load rides");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAction = async (bookingId, action) => {
    setActionId(bookingId);
    try {
      await axios.patch(`${API_BASE}/bookings/${bookingId}/${action}`, {}, {
        headers: getAuthHeaders(),
      });
      await fetchData();
    } catch (error) {
      alert(error.response?.data?.message || `Failed to ${action} booking`);
    } finally {
      setActionId(null);
    }
  };

  const pending = bookings.filter((b) => b.status === "pending");
  const past = bookings.filter((b) => b.status !== "pending");

  return (
    <div style={{ padding: "20px", maxWidth: 600 }}>
      <NavBar />

      <h2>Driver dashboard</h2>
      <p style={{ color: "#555", marginBottom: "20px" }}>
        Passengers book from Search. You accept or reject requests here.
      </p>

      <h3>Pending requests ({pending.length})</h3>

      {loading ? (
        <p>Loading...</p>
      ) : pending.length === 0 ? (
        <p>No pending requests right now.</p>
      ) : (
        pending.map((booking) => (
          <div key={booking._id} style={{ ...cardStyle, borderColor: "#3C3489" }}>
            <h4>
              {booking.rideId?.from} → {booking.rideId?.to}
            </h4>
            <p>Passenger: {booking.passengerId?.name || booking.passengerId?.email}</p>
            <p>Seats: {booking.seats}</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                type="button"
                style={acceptStyle}
                disabled={actionId === booking._id}
                onClick={() => handleAction(booking._id, "accept")}
              >
                Accept
              </button>
              <button
                type="button"
                style={rejectStyle}
                disabled={actionId === booking._id}
                onClick={() => handleAction(booking._id, "reject")}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}

      {past.length > 0 && (
        <>
          <h3 style={{ marginTop: "24px" }}>Past requests</h3>
          {past.map((booking) => (
            <div key={booking._id} style={cardStyle}>
              <p>
                {booking.rideId?.from} → {booking.rideId?.to} —{" "}
                <strong>{booking.status}</strong>
              </p>
              <p>{booking.passengerId?.name || booking.passengerId?.email}</p>
              {booking.status === "accepted" && booking.passengerId?._id && (
                <Link to={`/chats/${booking.passengerId._id}`}>Message passenger</Link>
              )}
            </div>
          ))}
        </>
      )}

      <hr style={{ margin: "28px 0" }} />

      <h3>My posted rides</h3>
      {loading ? (
        <p>Loading...</p>
      ) : rides.length === 0 ? (
        <p>
          No rides posted. <Link to="/post-ride">Post a ride</Link>
        </p>
      ) : (
        rides.map((ride) => (
          <div key={ride._id} style={cardStyle}>
            <h4>
              {ride.from} → {ride.to}
            </h4>
            <p>Date: {new Date(ride.date).toLocaleDateString()}</p>
            <p>Time: {ride.time}</p>
            <p>Seats left: {ride.seats}</p>
            <p>Price: ₹{ride.price}</p>
          </div>
        ))
      )}
    </div>
  );
}
