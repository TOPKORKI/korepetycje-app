import React, { useEffect, useState } from "react";

export default function App() {
  const [ads, setAds] = useState([]);
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const fetchAds = async () => {
    const res = await fetch("http://localhost:3001/ads");
    setAds(await res.json());
  };

  useEffect(() => { fetchAds(); }, []);

  const login = async () => {
    const res = await fetch("http://localhost:3001/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setToken(data.token);
  };

  const register = async () => {
    await fetch("http://localhost:3001/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    alert("Zarejestrowano – zaloguj się");
  };

  const addAd = async () => {
    await fetch("http://localhost:3001/ads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ name, price: 1 }),
    });
    setName("");
    fetchAds();
  };

  const bid = async (id) => {
    await fetch(`http://localhost:3001/ads/${id}/bid`, {
      method: "POST",
      headers: { Authorization: token },
    });
    fetchAds();
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f7fb", minHeight: "100vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 20 }}>
          🔥 Korepetycje TOP
        </h1>

        {/* AUTH BOX */}
        {!token && (
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 10px 25px rgba(0,0,0,0.05)", marginBottom: 20 }}>
            <h2 style={{ marginBottom: 10 }}>Zaloguj / Zarejestruj</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} style={inputStyle} />
              <input placeholder="Hasło" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <button style={btnPrimary} onClick={login}>Login</button>
              <button style={btnSecondary} onClick={register}>Rejestruj</button>
            </div>
          </div>
        )}

        {/* ADD AD */}
        {token && (
          <div style={{ background: "white", padding: 20, borderRadius: 12, boxShadow: "0 10px 25px rgba(0,0,0,0.05)", marginBottom: 20 }}>
            <h2>Dodaj ogłoszenie</h2>
            <div style={{ display: "flex", gap: 10 }}>
              <input placeholder="Np. Matematyka – liceum" value={name} onChange={(e)=>setName(e.target.value)} style={inputStyle} />
              <button style={btnPrimary} onClick={addAd}>Dodaj</button>
            </div>
          </div>
        )}

        {/* LIST */}
        <div style={{ display: "grid", gap: 15 }}>
          {ads.map((ad, i) => (
            <div key={ad._id} style={{
              background: i === 0 ? "#fff7e6" : "white",
              borderRadius: 16,
              padding: 20,
              boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>
                  #{i+1} {ad.name} {i===0 && "🔥 TOP"}
                </div>
                <div style={{ color: "#666" }}>{ad.price} zł</div>
              </div>
              {token && (
                <button style={btnPrimary} onClick={()=>bid(ad._id)}>
                  Przebij +1 zł
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ddd",
  flex: 1
};

const btnPrimary = {
  background: "#4f46e5",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600
};

const btnSecondary = {
  background: "#e5e7eb",
  border: "none",
  padding: "10px 16px",
  borderRadius: 8,
  cursor: "pointer"
};
