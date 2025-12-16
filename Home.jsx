import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../apis/api";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get("/books/latest"); // fetch latest 20 books
        setBooks(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching books", err);
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📚 New Arrivals</h2>

      {loading && <p>Loading books...</p>}
      {!loading && books.length === 0 && <p>No books available</p>}

      <div style={styles.grid}>
        {books.map((book) => (
          <div
            key={book._id}
            style={styles.card}
            onClick={() => navigate(`/book/${book._id}`)}
          >
            {book.image && (
              <img
                src={book.image}
                alt={book.title}
                style={styles.image}
              />
            )}
            <h3>{book.title}</h3>

      <p><b>Author:</b> {book.author}</p>
      <p><b>Category:</b> {book.category}</p>
      <p><b>Price:</b> ₹{book.price}</p>
      <p><b>Year:</b> {book.year}</p>
      <p><b>ISBN:</b> {book.isbn}</p>


          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "15px",
    borderRadius: "10px",
    background: "#ffffff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
};
	