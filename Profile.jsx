import { useEffect, useState } from "react";
import api from "../apis/api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);

  // 🔹 added fields only
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    place: "",
    education: "",
    phoneNumber: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      window.location.href = "/login";
      return;
    }

    api
      .get("/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProfile(res.data);
        setForm({
          name: res.data.name || "",
          email: res.data.email || "",
          age: res.data.age || "",
          place: res.data.place || "",
          education: res.data.education || "",
          phoneNumber: res.data.phoneNumber || "",
        });
      })
      .catch((err) => console.error(err));
  }, []);

  const handleUpdate = () => {
    const token = localStorage.getItem("token");

    api
      .put(
        "/profile/update",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        alert("Profile updated!");
        setEditing(false);
        setProfile(res.data.user || res.data);
      })
      .catch((err) => console.error(err));
  };

  if (!profile) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Profile</h1>

      {!editing ? (
        <>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Age:</strong> {profile.age}</p>
          <p><strong>Place:</strong> {profile.place}</p>
          <p><strong>Education:</strong> {profile.education}</p>
          <p><strong>PhoneNumber:</strong> {profile.phoneNumber}</p>

          <button onClick={() => setEditing(true)}>Edit Profile</button>
        </>
      ) : (
        <>
          <label>Name:</label><br />
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          /><br /><br />

          <label>Email:</label><br />
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          /><br /><br />

          <label>Age:</label><br />
          <input
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          /><br /><br />

          <label>Place:</label><br />
          <input
            value={form.place}
            onChange={(e) => setForm({ ...form, place: e.target.value })}
          /><br /><br />

          <label>Education:</label><br />
          <input
            value={form.education}
            onChange={(e) => setForm({ ...form, education: e.target.value })}
          /><br /><br />

          <label>Phone Number:</label><br />
          <input
            value={form.phoneNumber}
            onChange={(e) =>
              setForm({ ...form, phoneNumber: e.target.value })
            }
          /><br /><br />

          <button onClick={handleUpdate}>Save</button>
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </>
      )}
    </div>
  );
}
