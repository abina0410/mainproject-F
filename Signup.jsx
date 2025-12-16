import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../apis/api';
import logo from '../assets/logo.png';


export default function Signup() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [place, setPlace] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // ✅ Validate all fields
    if (!name || !age || !education || !email || !password || !phoneNumber || !place || !terms) {
      setError("Please fill all fields and accept terms");
      return;
    }

    setError('');
    setLoading(true);

    try {
      await api.post('/auth/signup', {
        name: name.trim(),
        age: Number(age),
        education: education.trim(),
        email: email.trim(),
        password,
        phoneNumber: phoneNumber.trim(),
        place: place.trim()
      });

      alert("Signup successful! You can now login.");
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.fullPage}>
      <form onSubmit={handleSignup} style={styles.card}>
        <img src={logo} alt="logo" style={{ width: 80, margin: "0 auto" }} />
        <h2 style={{ textAlign: "center" }}>Create Account</h2>

        <input style={styles.input} placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
        <input style={styles.input} placeholder="Age" type="number" value={age} onChange={e => setAge(e.target.value)} />
        <input style={styles.input} placeholder="Education" value={education} onChange={e => setEducation(e.target.value)} />
        <input style={styles.input} placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={styles.input} placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <input style={styles.input} placeholder="Phone Number" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} />
        <input style={styles.input} placeholder="Place" value={place} onChange={e => setPlace(e.target.value)} />

        <label>
          <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)} /> I agree that if the book is not returned or damaged,a fine will be charged.
        </label>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button style={styles.button} disabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        <p style={{ textAlign: 'center' }}>
          Already have an account? <span style={styles.link} onClick={() => navigate("/login")}>Login</span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  fullPage: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundImage: "url(/background2.jpg)",
    backgroundSize: 'cover',               // covers the entire area
    backgroundPosition: 'center',          // center the image
    backgroundRepeat: 'no-repeat',         // prevent tiling
  },
  card: {
    width: 320,
    padding: 25,
    borderRadius: 12,
    background: 'rgba(255,255,255,0.9)', // semi-transparent card so text is readable
    boxShadow: '0 0 12px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  },
  input: {
    padding: 10,
    borderRadius: 6,
    border: '1px solid #ccc'
  },
  button: {
    padding: 10,
    background: '#4A90E2',
    color: 'white',
    border: 'none',
    borderRadius: 6,
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  link: { color: '#4A90E2', cursor: 'pointer', fontWeight: 'bold' }
};
