import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE, getAuthHeaders } from "../utils/api";

export default function RideDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRide = async () => {
      try {
        const response = await axios.get(`${API_BASE}/rides/get/${id}`);
        setRide(response.data.ride);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to load ride");
        navigate("/search");
      } finally {
        setLoading(false);
      }
    };

    fetchRide();
  }, [id, navigate]);

  const handleBookRide = async () => {
    try {
      const response = await axios.post(
        `${API_BASE}/bookings/create`,
        { rideId: id, seats: 1 },
        { headers: getAuthHeaders() }
      );
      alert(response.data.message);
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Please log in to book a ride");
        navigate("/");
        return;
      }
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading...</p>;
  }

  if (!ride) {
    return null;
  }

  return (
    <div style={{ padding: "20px" }}>
      <nav style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
        <Link to="/search">Search</Link>
        <Link to="/my-rides">My Rides</Link>
        <Link to="/my-bookings">My Bookings</Link>
      </nav>

      <h2>
        {ride.from} → {ride.to}
      </h2>
      <p>Date: {new Date(ride.date).toLocaleDateString()}</p>
      <p>Time: {ride.time}</p>
      <p>Seats left: {ride.seats}</p>
      <p>Price: ₹{ride.price}</p>
      <p>Status: {ride.status}</p>
      {ride.driverId && (
        <p>
          Driver: {ride.driverId.name || ride.driverId.email}
        </p>
      )}
      <button
        type="button"
        onClick={handleBookRide}
        disabled={ride.seats < 1}
        style={{ marginTop: "12px" }}
      >
        {ride.seats < 1 ? "Full" : "Book Ride"}
      </button>
    </div>
  );
}
