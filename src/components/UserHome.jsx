// src/components/UserHome.jsx
import React, { useEffect, useState } from "react";
import { auth, db, storage } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useNavigate } from "react-router-dom";

const UserHome = () => {
  const [user, setUser] = useState(null);
  const [bikes, setBikes] = useState([]);
  const [selectedBike, setSelectedBike] = useState(null);

  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [licenseFile, setLicenseFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Only logged-in phone users allowed
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u || u.email) {
        navigate("/login");
      } else {
        setUser(u);
      }
    });
    return () => unsub();
  }, [navigate]);

  // Load bikes from Firestore
  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const snap = await getDocs(collection(db, "bikes"));
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setBikes(list);
      } catch (err) {
        console.error(err);
        alert("Failed to load bikes");
      }
    };
    fetchBikes();
  }, []);

  const handleBook = async () => {
    if (!selectedBike) {
      alert("Select a bike first.");
      return;
    }
    if (!aadhaarFile || !panFile || !licenseFile) {
      alert("Upload Aadhaar, PAN and Driving License before booking.");
      return;
    }

    try {
      setLoading(true);
      const bookingId = `${Date.now()}`;

      const aadhaarRef = ref(
        storage,
        `kyc/${user.uid}/${bookingId}/aadhaar_${aadhaarFile.name}`
      );
      const panRef = ref(
        storage,
        `kyc/${user.uid}/${bookingId}/pan_${panFile.name}`
      );
      const licenseRef = ref(
        storage,
        `kyc/${user.uid}/${bookingId}/license_${licenseFile.name}`
      );

      await uploadBytes(aadhaarRef, aadhaarFile);
      await uploadBytes(panRef, panFile);
      await uploadBytes(licenseRef, licenseFile);

      const aadhaarUrl = await getDownloadURL(aadhaarRef);
      const panUrl = await getDownloadURL(panRef);
      const licenseUrl = await getDownloadURL(licenseRef);

      await addDoc(collection(db, "bookings"), {
        userId: user.uid,
        userPhone: user.phoneNumber,
        bikeId: selectedBike.id,
        bikeModel: selectedBike.model,
        battery: selectedBike.battery,
        bookingTime: serverTimestamp(),
        aadhaarUrl,
        panUrl,
        licenseUrl,
        offlinePayment: true,
        status: "active",
        lastLocation: null,
      });

      alert("Booking confirmed! Pay offline at pickup.");
      setSelectedBike(null);
      setAadhaarFile(null);
      setPanFile(null);
      setLicenseFile(null);
    } catch (err) {
      console.error(err);
      alert("Failed to book bike");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="page-container" style={{ paddingTop: 32, paddingBottom: 40 }}>
      {/* HEADER */}
      <div
        className="card"
        style={{
          padding: 16,
          marginBottom: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderRadius: 14,
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>
            Available Electric Scooters
          </div>
          <div className="text-muted" style={{ fontSize: 13, marginTop: 2 }}>
            Logged in as {user?.phoneNumber}
          </div>
        </div>
        <button className="btn btn-outline btn-small" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* BIKES LIST */}
      <section className="card" style={{ borderRadius: 16, marginBottom: 20 }}>
        <h3>Bike list (must view before booking)</h3>
        <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
          Tap a card to select which scooter you want to book.
        </p>

        {bikes.length === 0 && (
          <p style={{ marginTop: 10 }}>No bikes configured yet.</p>
        )}

        <div className="bike-grid" style={{ marginTop: 12 }}>
          {bikes.map((bike) => (
            <div
              key={bike.id}
              onClick={() => setSelectedBike(bike)}
              className={
                "bike-card" +
                (selectedBike?.id === bike.id ? " selected" : "")
              }
            >
              <div style={{ fontWeight: 600, marginBottom: 4 }}>
                {bike.model || "E-Scooter"}
              </div>
              <div style={{ fontSize: 13, color: "#4b5563" }}>
                ID: <strong>{bike.id}</strong>
              </div>
              <div style={{ fontSize: 13, color: "#4b5563", marginTop: 3 }}>
                Battery: <strong>{bike.battery}%</strong>
              </div>
              <div style={{ fontSize: 12, marginTop: 6 }}>
                <span
                  className="badge"
                  style={{
                    background: bike.available ? "#dcfce7" : "#fee2e2",
                    color: bike.available ? "#166534" : "#b91c1c",
                  }}
                >
                  {bike.available ? "Available" : "Not available"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {selectedBike && (
          <div
            style={{
              marginTop: 14,
              padding: 10,
              borderRadius: 10,
              background: "#eff6ff",
              fontSize: 13,
            }}
          >
            Selected bike: <strong>{selectedBike.model}</strong> (ID:{" "}
            {selectedBike.id}) – Battery{" "}
            <strong>{selectedBike.battery}%</strong>
          </div>
        )}
      </section>

      {/* KYC + BOOKING */}
      <section className="card" style={{ borderRadius: 16 }}>
        <h3>Complete KYC & Book</h3>
        <p className="text-muted" style={{ fontSize: 13, marginTop: 4 }}>
          Select a bike above, then upload Aadhaar, PAN & Driving License.
          Payment is done offline at the pickup point.
        </p>

        <div className="form-section">
          <div className="form-row">
            <label>Aadhaar Card Image (required)</label>
            <input
              className="input"
              type="file"
              accept="image/*"
              onChange={(e) => setAadhaarFile(e.target.files[0])}
            />
          </div>

          <div className="form-row">
            <label>PAN Card Image (required)</label>
            <input
              className="input"
              type="file"
              accept="image/*"
              onChange={(e) => setPanFile(e.target.files[0])}
            />
          </div>

          <div className="form-row">
            <label>Driving License Image (required)</label>
            <input
              className="input"
              type="file"
              accept="image/*"
              onChange={(e) => setLicenseFile(e.target.files[0])}
            />
          </div>

          <button
            className="btn btn-primary"
            style={{ marginTop: 18 }}
            onClick={handleBook}
            disabled={loading}
          >
            {loading ? "Booking..." : "Book Bike (Payment Offline)"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default UserHome;
