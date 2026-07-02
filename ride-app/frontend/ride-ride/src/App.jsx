import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/signup";
import PostRide from "./pages/PostRide";
import SearchRides from "./pages/viewrides";
import MyRides from "./pages/MyRides";
import MyBookings from "./pages/MyBookings";
import RideDetail from "./pages/RideDetail";
import Chat from "./pages/Chat";
import LocationInput from "./components/LocationInput";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <SearchRides />
          </ProtectedRoute>
        }
      />
      <Route
        path="/post-ride"
        element={
          <ProtectedRoute>
            <PostRide />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-rides"
        element={
          <ProtectedRoute>
            <MyRides />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-bookings"
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ride/:id"
        element={
          <ProtectedRoute>
            <RideDetail />
          </ProtectedRoute>
        }
      />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  );
}

export default App;
