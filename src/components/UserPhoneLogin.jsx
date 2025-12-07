import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  onAuthStateChanged,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

const UserPhoneLogin = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // If already logged in (phone), go to /user
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u && !u.email) {
        navigate("/user");
      }
    });
    return () => unsub();
  }, [navigate]);

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        }
      );
    }
    return window.recaptchaVerifier;
  };

  const handleSendOtp = async () => {
    if (!phone.startsWith("+")) {
      alert("Please enter phone with country code, e.g. +91XXXXXXXXXX");
      return;
    }

    try {
      setLoading(true);
      const verifier = setupRecaptcha();
      const result = await signInWithPhoneNumber(auth, phone, verifier);
      setConfirmationResult(result);
      alert("OTP sent (or test OTP if using test number).");
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!confirmationResult || !otp) {
      alert("Enter OTP");
      return;
    }
    try {
      setLoading(true);
      await confirmationResult.confirm(otp);
      navigate("/user");
    } catch (err) {
      console.error(err);
      alert("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Electric Scooter Rental – User Login</h2>
        <p style={{ marginBottom: 4 }}>Owner: Aarya</p>

        <label style={styles.label}>Mobile Number (with country code)</label>
        <input
          style={styles.input}
          placeholder="+91XXXXXXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {!confirmationResult ? (
          <button style={styles.button} onClick={handleSendOtp} disabled={loading}>
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        ) : (
          <>
            <label style={styles.label}>Enter OTP</label>
            <input
              style={styles.input}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              style={styles.button}
              onClick={handleVerifyOtp}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify & Continue"}
            </button>
          </>
        )}

        <p style={{ marginTop: 16, fontSize: 13 }}>
          Note: Booking is online, but payment is done offline at pickup (cash /
          UPI).
        </p>

        {/* Invisible reCAPTCHA container */}
        <div id="recaptcha-container"></div>
      </div>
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

export default UserPhoneLogin;
