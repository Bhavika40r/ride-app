
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar">
      <Link className="nav-link" to="/search">Search Rides</Link>
      <Link className="nav-link" to="/post-ride">Post Ride</Link>
      <Link className="nav-link" to="/my-rides">My Rides</Link>
      <Link className="nav-link" to="/my-bookings">Bookings</Link>
      <Link className="nav-link" to="/chat"> Chat
      </Link>
      <Link className="nav-link" to="/chat">Account</Link>
 
    </nav>
  );
}
