import { Link } from "react-router-dom";

import React, {
  useEffect,
  useState
}
from "react";

export default function NavBar() {

  const [user, setUser] =
    useState(null);

  // GET USER FROM LOCALSTORAGE

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      setUser(
        JSON.parse(storedUser)
      );

    }

  }, []);

  // LOGOUT

  const handleLogout = () => {

    localStorage.removeItem("user");

    alert("Logged out");

    window.location.reload();

  };

  return (

    <nav
      style={{

        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",

        padding: "15px 30px",

        background: "#222",

        color: "white"

      }}
    >

      {/* LEFT SIDE */}

      <div
        style={{

          display: "flex",

          alignItems: "center",

          gap: "20px"

        }}
      >

        {/* LOGO */}

        <h2>
          RideShare
        </h2>

        <Link
          className="nav-link"
          to="/search"
          style={{ color: "white" }}
        >
          Search Rides
        </Link>

        <Link
          className="nav-link"
          to="/post-ride"
          style={{ color: "white" }}
        >
          Post Ride
        </Link>

        <Link
          className="nav-link"
          to="/my-rides"
          style={{ color: "white" }}
        >
          My Rides
        </Link>

        <Link
          className="nav-link"
          to="/my-bookings"
          style={{ color: "white" }}
        >
          Bookings
        </Link>

      </div>

      {/* RIGHT SIDE */}

      <div
        style={{

          display: "flex",

          alignItems: "center",

          gap: "20px"

        }}
      >

        {/* CHAT */}

        <Link
          className="nav-link"
          to="/chat"
          style={{ color: "white" }}
        >
          💬 Chat
        </Link>

        {/* NOTIFICATION */}

        <div>
          🔔
        </div>

        {/* USER INFO */}

        {
          user && (

            <div
              style={{

                display: "flex",

                alignItems: "center",

                gap: "10px"

              }}
            >

              {/* PROFILE IMAGE */}

              <img

                src={
                  user.image ||
                  "https://i.pravatar.cc/40"
                }

                alt="profile"

                style={{

                  width: "40px",

                  height: "40px",

                  borderRadius: "50%"

                }}
              />

              {/* USER DETAILS */}

              <div>

                <div>
                  {user.name}
                </div>

                <small>
                  {user.role}
                </small>

              </div>

            </div>

          )
        }

        {/* ACCOUNT */}

        <Link
          className="nav-link"
          to="/account"
          style={{ color: "white" }}
        >
          Account
        </Link>

        {/* LOGOUT */}

        <button
          onClick={handleLogout}

          style={{

            padding: "8px 15px",

            cursor: "pointer"

          }}
        >
          Logout
        </button>

      </div>

    </nav>

  );

}