import React, { useEffect, useState } from "react";
import api from "../apis/api";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newBook, setNewBook] = useState({
    image: "",
    Price: "",
    Year: "",
    isbn: "",
    category: "",
    availability: true,
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const [booksRes, usersRes] = await Promise.all([
        api.get("/admin/books"),
        api.get("/admin/users"),
      ]);
      setBooks(booksRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error("Admin fetch error:", err);
      navigate("/home");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/books", newBook);
      setNewBook({
        image: "",
        Price: "",
        Year: "",
        isbn: "",
        category: "",
        availability: true,
      });
      fetchData();
    } catch (err) {
      console.error("Add book error:", err);
      alert("Failed to add book");
    }
  };

  const toggleAvailability = async (id) => {
    try {
      const book = books.find((b) => b._id === id);
      if (!book) return;
      await api.put(`/admin/books/${id}`, {
        availability: !book.availability,
      });
      fetchData();
    } catch (err) {
      console.error("Toggle availability error:", err);
      alert("Failed to update status");
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await api.delete(`/admin/books/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete book error:", err);
      alert("Failed to delete book");
    }
  };

  const toggleBlockUser = async (id) => {
    if (!window.confirm("Change user block status?")) return;
    try {
      await api.put(`/admin/users/${id}/block`);
      fetchData();
    } catch (err) {
      console.error("Block user error:", err);
      alert("Failed to update user");
    }
  };

  if (loading) {
    return <div style={{ padding: "20px" }}>Loading admin dashboard...</div>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      {/* Add Book */}
      <section style={{ marginTop: "20px", marginBottom: "30px" }}>
        <h2>Add Book</h2>
        <form
          onSubmit={handleAddBook}
          style={{ display: "grid", gap: "10px", maxWidth: "400px" }}
        >
          <input
            type="text"
            placeholder="Image URL"
            value={newBook.image}
            onChange={(e) =>
              setNewBook({ ...newBook, image: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Price"
            value={newBook.Price}
            onChange={(e) =>
              setNewBook({ ...newBook, Price: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Year"
            value={newBook.Year}
            onChange={(e) => setNewBook({ ...newBook, Year: e.target.value })}
          />
          <input
            type="text"
            placeholder="ISBN"
            value={newBook.isbn}
            onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
          />
          <input
            type="text"
            placeholder="Category"
            value={newBook.category}
            onChange={(e) =>
              setNewBook({ ...newBook, category: e.target.value })
            }
          />
          <button type="submit">Add Book</button>
        </form>
      </section>

      {/* Books */}
      <section style={{ marginBottom: "30px" }}>
        <h2>Books ({books.length})</h2>
        <table
          border="1"
          cellPadding="8"
          cellSpacing="0"
          style={{ width: "100%", marginTop: "10px" }}
        >
          <thead>
            <tr>
              <th>Image</th>
              <th>ISBN</th>
              <th>Category</th>
              <th>Price</th>
              <th>Year</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr key={b._id}>
                <td>{b.image}</td>
                <td>{b.isbn}</td>
                <td>{b.category}</td>
                <td>{b.Price}</td>
                <td>{b.Year}</td>
                <td>{b.availability ? "Available" : "Rented"}</td>
                <td>
                  <button onClick={() => toggleAvailability(b._id)}>
                    {b.availability ? "Mark Rented" : "Mark Available"}
                  </button>
                  <button
                    onClick={() => deleteBook(b._id)}
                    style={{ marginLeft: "8px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Users */}
      <section>
        <h2>Users ({users.length})</h2>
        <table
          border="1"
          cellPadding="8"
          cellSpacing="0"
          style={{ width: "100%", marginTop: "10px" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Place</th>
              <th>Age</th>
              <th>Education</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.place}</td>
                <td>{u.age}</td>
                <td>{u.education}</td>
                <td>{u.phone}</td>
                <td>{u.blocked ? "Blocked" : "Active"}</td>
                <td>
                  <button onClick={() => toggleBlockUser(u._id)}>
                    {u.blocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
