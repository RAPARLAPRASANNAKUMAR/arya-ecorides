import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

const OWNER_EMAIL = "owner@aarya-ebike.com"; // same as in rules

const OwnerLogin = () => {
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // If already owner, go directly to dashboard
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u && u.email === OWNER_EMAIL) {
        navigate("/owner");
      }
    });
    return () => unsub();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const cred = await signInWithEmailAndPassword(auth, email, password);
      if (cred.user.email !== OWNER_EMAIL) {
        alert("Not authorized as owner");
        return;
      }
      navigate("/owner");
    } catch (err) {
      console.error(err);
      alert("Owner login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h2>Aarya – Owner Login (Hidden Admin)</h2>

        <label style={styles.label}>Owner Email</label>
        <input
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>Password</label>
        <input
          style={styles.input}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login as Owner"}
        </button>

        <p style={{ marginTop: 12, fontSize: 12 }}>
          This page is not linked from user flow. Only Aarya should know this
          URL and credentials.
        </p>
      </form>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#111827",
    color: "#f9fafb",
  },
  card: {
    background: "#1f2937",
    padding: 24,
    borderRadius: 8,
    width: 420,
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },
  label: {
    display: "block",
    marginTop: 16,
    marginBottom: 4,
  },
  input: {
    width: "100%",
    padding: 8,
    borderRadius: 4,
    border: "1px solid #4b5563",
    background: "#111827",
    color: "#f9fafb",
  },
  button: {
    marginTop: 16,
    width: "100%",
    padding: 10,
    borderRadius: 4,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },
};

export default OwnerLogin;
