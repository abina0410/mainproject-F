import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apis/api";
import logo from "../assets/logo.png";

export default function Login({ setIsAuth }) {
  const [email,        setEmail]    = useState("");
  const [password,     setPassword] = useState("");
  const [error,        setError]    = useState("");
  const [loading,      setLoading]  = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // ✅ keep your existing important parts
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);

      // ✅ NEW: store admin flag (this is the only real addition)
      if (res.data.user && typeof res.data.user.isAdmin !== "undefined") {
        localStorage.setItem("isAdmin", res.data.user.isAdmin ? "true" : "false");
      } else {
        localStorage.setItem("isAdmin", "false");
      }

      setIsAuth(true);
      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url(/background2.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          ...styles.container,
          backgroundColor: "rgba(255,255,255,0.85)",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{ width: "100px", margin: "0 auto" }}
        />

        <h2 style={styles.title}>Login</h2>

        <input
          style={styles.input}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          style={styles.button}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          Don't have an account?{" "}
          <span
            style={{
              color: "#4A90E2",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "300px",
    margin: "0 auto",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  title: { textAlign: "center" },
  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    background: "#4A90E2",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  error: { color: "red", fontSize: "14px" },
};
