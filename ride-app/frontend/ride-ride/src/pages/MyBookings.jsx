import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import { API_BASE, getAuthHeaders } from "../utils/api";

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(`${API_BASE}/bookings/my`, {
          headers: getAuthHeaders(),
        });
        setBookings(response.data.bookings);
      } catch (error) {
        if (error.response?.status === 401) {
          navigate("/");
          return;
        }
        alert(error.response?.data?.message || "Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]);

  return (
    <div style={{ padding: "20px" }}>
      <NavBar />

      <h2>My Bookings</h2>

      {loading ? (
        <p>Loading...</p>
      ) : bookings.length === 0 ? (
        <p>You have no bookings yet.</p>
      ) : (
        bookings.map((booking) => (
          <div
            key={booking._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>Status: {booking.status}</p>
            <p>Seats booked: {booking.seats}</p>
            {booking.rideId && (
              <>
                <h3>
                  {booking.rideId.from} → {booking.rideId.to}
                </h3>
                <p>Date: {new Date(booking.rideId.date).toLocaleDateString()}</p>
                <p>Time: {booking.rideId.time}</p>
                <p>Price: ₹{booking.rideId.price}</p>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}
