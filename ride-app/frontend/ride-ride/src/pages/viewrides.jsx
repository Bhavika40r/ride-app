
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import NavBar from "../components/NavBar";
import { API_BASE, getAuthHeaders } from "../utils/api";
import LocationInput from "../components/LocationInput";
export default function SearchRides() {
  const navigate = useNavigate();

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.get(`${API_BASE}/rides/search`, {
        params: { from, to, date },
      });

      setRides(response.data.rides);
      setSearched(true);
    } catch (error) {
      alert(error.response?.data?.message || "Error fetching rides");
    } finally {
      setLoading(false);
    }
  };

  const handleBookRide = async (rideId) => {
    try {
      const response = await axios.post(
        `${API_BASE}/bookings/create`,
        { rideId, seats: 1 },
        { headers: getAuthHeaders() }
      );

      alert(response.data.message);
    } catch (error) {
      if (error.response?.status === 401) {
        alert("Please login first");
        navigate("/");
        return;
      }

      alert(error.response?.data?.message || "Booking failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="page-container">
      <NavBar />

      <div className="card">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="heading">Search Rides</h1>

          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <form className="form" onSubmit={handleSearch}>
          <LocationInput 
            className="input"
            type="text"
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
          />

          <LocationInput
            className="input"
            type="text"
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />

          <input
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button className="btn" type="submit">
            {loading ? "Searching..." : "Search Rides"}
          </button>
        </form>
      </div>

      <h2 className="heading">Available Rides</h2>

      {!searched ? (
        <div className="card">Search rides to see available results.</div>
      ) : rides.length === 0 ? (
        <div className="card">No rides found.</div>
      ) : (
        <div className="ride-grid">
          {rides.map((ride) => (
            <div className="card" key={ride._id}>
              <h3 className="ride-title">
                {ride.from} → {ride.to}
              </h3>

              <p className="ride-info">
                <strong>Date:</strong>{" "}
                {new Date(ride.date).toLocaleDateString()}
              </p>

              <p className="ride-info">
                <strong>Time:</strong> {ride.time}
              </p>

              <p className="ride-info">
                <strong>Seats Left:</strong> {ride.seats}
              </p>

              <p className="ride-info">
                <strong>Price:</strong> ₹{ride.price}
              </p>

              {ride.driverId && (
                <p className="ride-info">
                  <strong>Driver:</strong>{" "}
                  {ride.driverId.name || ride.driverId.email}
                </p>
              )}

              <div className="actions">
                <Link className="btn btn-secondary" to={`/ride/${ride._id}`}>
                  Details
                </Link>

                <button
                  className="btn"
                  onClick={() => handleBookRide(ride._id)}
                  disabled={ride.seats < 1}
                >
                  {ride.seats < 1 ? "Full" : "Book Ride"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
