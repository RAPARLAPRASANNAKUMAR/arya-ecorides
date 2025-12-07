import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const OWNER_EMAIL = "owner@aarya-ebike.com";

const OwnerDashboard = () => {
  const [owner, setOwner] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [newBikeModel, setNewBikeModel] = useState("");
  const [newBikeBattery, setNewBikeBattery] = useState("");

  const navigate = useNavigate();

  // Guard: only owner
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u || u.email !== OWNER_EMAIL) {
        navigate("/owner-login");
      } else {
        setOwner(u);
      }
    });
    return () => unsub();
  }, [navigate]);

  // Real-time bookings
  useEffect(() => {
    const q = query(
      collection(db, "bookings"),
      orderBy("bookingTime", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setBookings(list);
    });
    return () => unsub();
  }, []);

  // Real-time bikes
  useEffect(() => {
    const bikesCol = collection(db, "bikes");
    const unsub = onSnapshot(bikesCol, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setBikes(list);
    });
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/owner-login");
  };

  const handleAddBike = async (e) => {
    e.preventDefault();
    if (!newBikeModel || !newBikeBattery) {
      alert("Enter model and battery");
      return;
    }
    const batteryNumber = Number(newBikeBattery);
    if (Number.isNaN(batteryNumber) || batteryNumber < 0 || batteryNumber > 100) {
      alert("Battery must be 0–100");
      return;
    }

    try {
      await addDoc(collection(db, "bikes"), {
        model: newBikeModel,
        battery: batteryNumber,
        available: true,
        createdAt: serverTimestamp(),
      });
      setNewBikeModel("");
      setNewBikeBattery("");
    } catch (err) {
      console.error(err);
      alert("Failed to add bike");
    }
  };

  const toggleBikeAvailability = async (bike) => {
    try {
      await updateDoc(doc(db, "bikes", bike.id), {
        available: !bike.available,
      });
    } catch (err) {
      console.error(err);
      alert("Failed to update bike availability");
    }
  };

  // Simulated GPS update – in real mobile app, this will be automatic
  const handleUpdateLocation = async (booking) => {
    const latStr = prompt(
      "Enter latest latitude",
      booking.lastLocation?.lat ?? ""
    );
    if (!latStr) return;

    const lngStr = prompt(
      "Enter latest longitude",
      booking.lastLocation?.lng ?? ""
    );
    if (!lngStr) return;

    const lat = parseFloat(latStr);
    const lng = parseFloat(lngStr);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      alert("Latitude/Longitude must be numbers");
      return;
    }

    try {
      await updateDoc(doc(db, "bookings", booking.id), {
        lastLocation: {
          lat,
          lng,
          updatedAt: serverTimestamp(),
        },
      });
    } catch (err) {
      console.error(err);
      alert("Failed to update location");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2>Aarya – Owner Panel</h2>
        <div>
          <span style={{ marginRight: 8 }}>{owner?.email}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>

      {/* Bikes management */}
      <section>
        <h3 style={styles.sectionTitle}>Manage Bikes</h3>

        <form onSubmit={handleAddBike} style={styles.bikeForm}>
          <input
            type="text"
            placeholder="Model (e.g., Ola S1)"
            value={newBikeModel}
            onChange={(e) => setNewBikeModel(e.target.value)}
            style={styles.textInput}
          />
          <input
            type="number"
            placeholder="Battery %"
            value={newBikeBattery}
            onChange={(e) => setNewBikeBattery(e.target.value)}
            style={styles.textInput}
          />
          <button type="submit" style={styles.smallButton}>
            Add Bike
          </button>
        </form>

        {bikes.length === 0 ? (
          <p>No bikes configured yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Bike ID</th>
                <th style={styles.th}>Model</th>
                <th style={styles.th}>Battery</th>
                <th style={styles.th}>Available</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {bikes.map((b) => (
                <tr key={b.id}>
                  <td style={styles.td}>{b.id}</td>
                  <td style={styles.td}>{b.model}</td>
                  <td style={styles.td}>{b.battery}%</td>
                  <td style={styles.td}>{b.available ? "Yes" : "No"}</td>
                  <td style={styles.td}>
                    <button
                      type="button"
                      style={styles.smallButton}
                      onClick={() => toggleBikeAvailability(b)}
                    >
                      Set {b.available ? "Unavailable" : "Available"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Bookings */}
      <section style={{ marginTop: 24 }}>
        <h3 style={styles.sectionTitle}>Active & Recent Bookings</h3>

        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>User Phone</th>
                <th style={styles.th}>Bike</th>
                <th style={styles.th}>Battery</th>
                <th style={styles.th}>Booking Time</th>
                <th style={styles.th}>KYC Docs</th>
                <th style={styles.th}>Payment</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Live Location</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td style={styles.td}>{b.userPhone}</td>
                  <td style={styles.td}>
                    {b.bikeId}
                    <br />
                    {b.bikeModel}
                  </td>
                  <td style={styles.td}>{b.battery}%</td>
                  <td style={styles.td}>
                    {b.bookingTime?.toDate
                      ? b.bookingTime.toDate().toLocaleString()
                      : "-"}
                  </td>
                  <td style={styles.td}>
                    {b.aadhaarUrl ? (
                      <a
                        href={b.aadhaarUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.linkButton}
                      >
                        Aadhaar
                      </a>
                    ) : (
                      "Missing"
                    )}
                    {" | "}
                    {b.panUrl ? (
                      <a
                        href={b.panUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.linkButton}
                      >
                        PAN
                      </a>
                    ) : (
                      "Missing"
                    )}
                    {" | "}
                    {b.licenseUrl ? (
                      <a
                        href={b.licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={styles.linkButton}
                      >
                        License
                      </a>
                    ) : (
                      "Missing"
                    )}
                  </td>
                  <td style={styles.td}>
                    {b.offlinePayment ? "Offline (Cash/UPI)" : "-"}
                  </td>
                  <td style={styles.td}>{b.status}</td>
                  <td style={styles.td}>
                    {b.lastLocation ? (
                      <>
                        Lat: {b.lastLocation.lat}
                        <br />
                        Lng: {b.lastLocation.lng}
                        <br />
                        <a
                          href={`https://www.google.com/maps?q=${b.lastLocation.lat},${b.lastLocation.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          style={styles.linkButton}
                        >
                          Open in Maps
                        </a>
                      </>
                    ) : (
                      "No location yet"
                    )}
                    <br />
                    <button
                      type="button"
                      style={{ ...styles.smallButton, marginTop: 4 }}
                      onClick={() => handleUpdateLocation(b)}
                    >
                      Update Location
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <small style={{ marginTop: 16, display: "block", fontSize: 12 }}>
        In the future Android app, the rider’s phone will automatically update
        each booking&apos;s <code>lastLocation</code> in Firestore. This panel
        already shows the latest stored GPS and opens it in Google Maps.
      </small>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 1100,
    margin: "20px auto",
    padding: 20,
    fontFamily: "sans-serif",
    color: "#f9fafb",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  logoutBtn: {
    padding: "6px 10px",
    borderRadius: 4,
    border: "1px solid #ccc",
    background: "#f5f5f5",
    cursor: "pointer",
    color: "#111827",
  },
  sectionTitle: {
    marginBottom: 8,
  },
  bikeForm: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  textInput: {
    padding: 6,
    borderRadius: 4,
    border: "1px solid #ccc",
    minWidth: 160,
  },
  smallButton: {
    padding: "6px 10px",
    borderRadius: 4,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    fontSize: 13,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 8,
    fontSize: 14,
    background: "#111827",
  },
  th: {
    border: "1px solid #4b5563",
    padding: 8,
    textAlign: "left",
  },
  td: {
    border: "1px solid #4b5563",
    padding: 8,
    verticalAlign: "top",
  },
  linkButton: {
    color: "#38bdf8",
    textDecoration: "underline",
    cursor: "pointer",
    fontSize: 13,
  },
};

export default OwnerDashboard;
