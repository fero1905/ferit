"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";
import { getShuttles } from "../lib/api";
import { QRCodeCanvas } from "qrcode.react";

const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), { ssr: false });

export default function Home() {
  const [shuttles, setShuttles] = useState([]);
  const [qrValue, setQrValue] = useState(""); // QR kod değeri

  useEffect(() => {
    async function fetchData() {
      const data = await getShuttles();
      setShuttles(data);
    }
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleQr = () => {
    const randomCode = Math.random().toString(36).substring(2, 10);
    setQrValue(randomCode);
  };

  const closeQr = () => setQrValue("");

  return (
    <div style={{ position: "relative" }}>
      {/* Butonlar */}
      <div style={{
        position: "absolute",
        top: "20px",
        right: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 1000
      }}>
        <button
          onClick={handleQr}
          className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Check-in
        </button>
        <button
          onClick={handleQr}
          className="p-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
        >
          Check-out
        </button>
      </div>

      {/* QR Overlay */}
      {qrValue && (
        <div
          onClick={closeQr}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div onClick={(e) => e.stopPropagation()} style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
            <QRCodeCanvas value={qrValue} size={200} />
          </div>
        </div>
      )}

      <MapContainer center={[38.50, 27.03]} zoom={12} style={{ height: "100vh", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {shuttles.map((s, index) => (
          <Marker key={s.shuttle_id + index} position={[s.latitude, s.longitude]}>
            <Popup>
              <b>Servis ID:</b> {s.shuttle_id}
              <br />
              <b>Son güncelleme:</b>{" "}
              {s.updated_at ? new Date(s.updated_at).toLocaleTimeString() : "Yok"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
