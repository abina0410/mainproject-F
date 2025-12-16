import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import BookDetails from "./pages/BookDetails";
import Rentals from "./pages/Rentals";
import AdminDashboard from "./pages/AdminDashboard.jsx";

export default function App() {
  const [isAuth, setIsAuth] = useState(
    !!localStorage.getItem("token")
  );

  // Read admin flag set in Login.jsx
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  return (
    <>
      {isAuth && <Navbar setIsAuth={setIsAuth} />}

      <Routes>
        <Route
          path="/login"
          element={
            isAuth ? <Navigate to="/home" /> : <Login setIsAuth={setIsAuth} />
          }
        />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/home"
          element={isAuth ? <Home /> : <Navigate to="/login" />}
        />

        <Route
          path="/profile"
          element={isAuth ? <Profile /> : <Navigate to="/login" />}
        />

        <Route
          path="/book/:id"
          element={isAuth ? <BookDetails /> : <Navigate to="/login" />}
        />

        <Route
            path="/rentals"
            element={isAuth ? <Rentals /> : <Navigate to="/login" />}
        />


        {/* Admin route – only if logged in AND admin */}
        <Route
          path="/admin"
          element={
            isAuth && isAdmin ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/home" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}
