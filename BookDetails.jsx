import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../apis/api";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleRent = async () => {
    if (!book.availability) return;
    try {
      await api.post("/rentals/request", { bookId: book._id });
      alert("Rental request sent!");
      setBook({ ...book, availability: false });
    } catch (err) {
      console.error(err);
      alert("Failed to send rental request");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!book) return <h2 style={{ textAlign: "center" }}>Book not found</h2>;

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        {book.image && <img src={book.image} alt={book.title} style={styles.image} />}

        <div style={styles.info}>
          <h2 style={styles.title}>{book.title}</h2>

          <p><b>Author:</b> {book.author}</p>
          <p><b>Category:</b> {book.category}</p>
          <p><b>Year:</b> {book.year || "Not available"}</p>
          <p><b>ISBN:</b> {book.isbn}</p>
          <p><b>Availability:</b> {book.availability ? "Available" : "Rented"}</p>

          <div style={styles.buttons}>
            <button onClick={handleLike} style={styles.likeBtn}>
              {liked ? "❤️ Liked" : "🤍 Like"}
            </button>

            <button
              onClick={handleRent}
              style={{
                ...styles.rentBtn,
                backgroundColor: book.availability ? "#4A90E2" : "#999",
              }}
              disabled={!book.availability}
            >
              Rent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
  },
  card: {
    display: "flex",
    gap: "30px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    maxWidth: "900px",
    background: "#fff",
  },
  image: {
    width: "300px",
    height: "420px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  info: {
    flex: 1,
    fontSize: "18px",
    lineHeight: "1.6",
  },
  title: {
    marginBottom: "15px",
    fontSize: "28px",
    fontWeight: "bold",
  },
  buttons: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },
  likeBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "1px solid #ff4d4d",
    background: "white",
    color: "#ff4d4d",
    fontWeight: "bold",
    cursor: "pointer",
  },
  rentBtn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default BookDetails;
	