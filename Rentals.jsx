import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../apis/api"; // your axios instance

export default function Rentals() {
  const navigate = useNavigate();
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRentals = async () => {
    try {
      const res = await api.get("/rentals/my");
      setRentals(res.data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
      if (err.response?.status === 401) navigate("/login");
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const cancelRental = async (id) => {
    try {
      await api.delete(`/rentals/cancel/${id}`);
      setRentals((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to cancel rental");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h2>Your Rentals</h2>

      <Link to="/">
        <button
          style={{
            padding: "8px 15px",
            background: "#4A90E2",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            marginBottom: "20px",
            cursor: "pointer"
          }}
        >
          Back to Home
        </button>
      </Link>

      {rentals.length === 0 ? (
        <p>You have no rented books.</p>
      ) : (
        rentals.map((r) => (
          <div
            key={r._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div>
              <h3>{r.bookId?.title}</h3>
              <p>Author: {r.bookId?.author}</p>
              <p>Status: {r.status}</p>
              <p>Rented on: {new Date(r.createdAt).toLocaleDateString()}</p>
            </div>

            {r.status === "rented" && (
              <button
                onClick={() => cancelRental(r._id)}
                style={{
                  padding: "8px 15px",
                  background: "#ff4d4d",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Cancel Rental
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
