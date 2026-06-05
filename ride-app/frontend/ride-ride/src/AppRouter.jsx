import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/signup";

export default function AppRouter() {
  const path = typeof window !== "undefined" ? window.location.pathname : "/";

  if (path === "/signup") return <Signup />;
  return <Login />;
}

