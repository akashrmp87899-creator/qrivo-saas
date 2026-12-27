

const getFoodImg = (name) => {
  const n = (name || "").toLowerCase();
  let bg = "#1e3a8a", emoji = "🍽️", tag = "SPECIAL";
  if (n.includes("paneer")) { bg = "#b45309"; emoji = "🧆"; tag = "PANEER"; }
  else if (n.includes("chicken") || n.includes("mutton") || n.includes("gravy")) { bg = "#991b1b"; emoji = "🍗"; tag = "NON-VEG"; }
  else if (n.includes("water") || n.includes("drink") || n.includes("juice")) { bg = "#0369a1"; emoji = "🥤"; tag = "DRINK"; }
  else if (n.includes("biryani") || n.includes("rice")) { bg = "#854d0e"; emoji = "🍛"; tag = "BIRYANI"; }
  else if (n.includes("pizza")) { bg = "#c2410c"; emoji = "🍕"; tag = "PIZZA"; }
  else if (n.includes("burger")) { bg = "#a16207"; emoji = "🍔"; tag = "BURGER"; }
  else if (n.includes("dosa") || n.includes("idli")) { bg = "#047857"; emoji = "🥞"; tag = "SOUTH"; }
  else if (n.includes("coffee") || n.includes("tea") || n.includes("chai")) { bg = "#78350f"; emoji = "☕"; tag = "HOT"; }
  const svg = `<svg xmlns="http://w3.org" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="160" height="160" rx="24" fill="url(#g)"/><text x="80" y="92" font-size="68" text-anchor="middle">${emoji}</text><text x="80" y="138" font-size="16" font-family="sans-serif" font-weight="bold" fill="#ffcc00" text-anchor="middle">${tag}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

import { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import CustomerMenu from "./CustomerMenu";

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const qrRes = params.get("restaurant");
  const qrTable = params.get("table");

  if (qrRes && qrTable) {
    return <CustomerMenu restaurantId={qrRes} tableNumber={qrTable} />;
  }

  return <AdminPanel />;
}

function AdminPanel() {
  const [isRegister, setIsRegister] = useState(false);
  const [restaurantName, setRestaurantName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const [tab, setTab] = useState("orders");
  const [menuList, setMenuList] = useState([]);
  const [itemName, setItemName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Main Course");

  const [tableList, setTableList] = useState([]);
  const [tableNumber, setTableNumber] = useState("");
  const [orders, setOrders] = useState([]);
const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  useEffect(() => {
    if (!user) return;
    const fetchAll = () => {
      fetch(`/api/menu/${user.id}`).then((r) => r.json()).then(setMenuList);
      fetch(`/api/tables/${user.id}`).then((r) => r.json()).then(setTableList);
      fetch(`/api/orders/${user.id}`).then((r) => r.json()).then(setOrders);
    };
    fetchAll();
    const id = setInterval(fetchAll, 4000);
    return () => clearInterval(id);
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    const url = isRegister ? "/api/auth/register" : "/api/auth/login";
    const body = isRegister ? { restaurantName, ownerName, email, password } : { email, password };
    const res = await fetch(`${url}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Error");
    if (isRegister) {
      alert("Registered! Please login.");
      setIsRegister(false);
    } else {
      setUser(data.restaurant);
    }
  };

  const addMenu = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restaurantId: user.id, itemName, price, category }),
    });
    const item = await res.json();
    setMenuList([...menuList, item]);
    setItemName("");
    setPrice("");
  };

  const addTable = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/tables", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restaurantId: user.id, tableNumber }),
    });
    const tbl = await res.json();
    setTableList([...tableList, tbl]);
    setTableNumber("");
  };

  const setStatus = async (orderId, status) => {
    await fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  if (!user) {
    return (
      <div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "Arial" }}>
        <div style={{ background: "#1e293b", padding: "40px", borderRadius: "20px", width: "360px", textAlign: "center" }}>
          <h1 style={{ color: "#ffcc00" }}>QRIVO</h1>
          {error && <p style={{ color: "#f87171" }}>{error}</p>}
          <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {isRegister && (
              <>
                <input placeholder="Restaurant Name" value={restaurantName} onChange={(e) => setRestaurantName(e.target.value)} style={inp} required />
                <input placeholder="Owner Name" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} style={inp} required />
              </>
            )}
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inp} required />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inp} required />
            <button type="submit" style={btn}>{isRegister ? "Register" : "Login"}</button>
          </form>
          <p style={{ marginTop: "15px", fontSize: "14px" }}>
            <span onClick={() => setIsRegister(!isRegister)} style={{ color: "#ffcc00", cursor: "pointer" }}>
              {isRegister ? "Already have account? Login" : "New Restaurant? Register"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "white", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 40px", background: "#1e293b" }}>
        <h2 style={{ color: "#ffcc00", margin: 0 }}>QRIVO — {user.restaurantName}</h2>
        <button onClick={() => setUser(null)} style={{ background: "#ef4444", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", cursor: "pointer" }}>Logout</button>
      </div>

      <div style={{ maxWidth: "900px", margin: "30px auto", padding: "0 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "15px", marginBottom: "25px" }}>
  <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,204,0,0.25)" }}>
    <small style={{ color: "#94a3b8" }}>Total Revenue</small>
    <h2 style={{ color: "#4ade80", margin: "5px 0 0 0" }}>₹{totalRevenue}</h2>
  </div>
  <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,204,0,0.25)" }}>
    <small style={{ color: "#94a3b8" }}>Total Orders</small>
    <h2 style={{ color: "#ffcc00", margin: "5px 0 0 0" }}>{orders.length}</h2>
  </div>
  <div style={{ background: "#1e293b", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,204,0,0.25)" }}>
    <small style={{ color: "#94a3b8" }}>Active Tables</small>
    <h2 style={{ color: "#38bdf8", margin: "5px 0 0 0" }}>{tableList.length}</h2>
  </div>
</div>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button onClick={() => setTab("orders")} style={tab === "orders" ? btn : tabBtn}>Live Orders ({orders.length})</button>
          <button onClick={() => setTab("menu")} style={tab === "menu" ? btn : tabBtn}>Menu ({menuList.length})</button>
          <button onClick={() => setTab("tables")} style={tab === "tables" ? btn : tabBtn}>Tables & QR ({tableList.length})</button>
          <button onClick={() => { const u = prompt("Enter Restaurant UPI ID (e.g. name@okaxis):"); if(u) fetch("/api/restaurant/" + (typeof user !== "undefined" ? user.id : restaurant.id) + "/upi", {method:"PUT", headers:{"Content-Type":"application/json"}, body:JSON.stringify({upiId:u})}).then(()=>alert("UPI Payment ID Saved!")); }} style={{background:"#10b981", color:"#000", fontWeight:"bold", padding:"10px 16px", borderRadius:"10px", border:"none", cursor:"pointer"}}>Set UPI Payment</button>
        </div>

        {tab === "orders" && (
          <div style={box}>
            <h2 style={{ color: "#ffcc00", marginTop: 0 }}>Live Orders</h2>
            {orders.length === 0 ? <p>No orders yet.</p> : (
              <div style={grid}>
                {orders.map((o) => (
                  <div key={o.id} style={card}>
                    <strong style={{ color: "#ffcc00" }}>{o.tableNumber}</strong> — <span>{o.status}</span>
                    <div style={{ margin: "10px 0" }}>{o.items.map((i, idx) => <div key={idx}>{i.itemName} × {i.qty}</div>)}</div>
                    <p style={{ color: "#4ade80", fontWeight: "bold" }}>Total: ₹{o.totalAmount}</p>
                    {o.status === "Pending" && <button onClick={() => setStatus(o.id, "Preparing")} style={btn}>Start Preparing</button>}
                    {o.status === "Preparing" && <button onClick={() => setStatus(o.id, "Served")} style={{ ...btn, background: "#4ade80" }}>Mark Served</button>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "menu" && (
          <div style={box}>
            <h2 style={{ color: "#ffcc00", marginTop: 0 }}>Add Dish</h2>
            <form onSubmit={addMenu} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input placeholder="Dish Name" value={itemName} onChange={(e) => setItemName(e.target.value)} style={inp} required />
              <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} style={inp} required />
              <select value={category} onChange={(e) => setCategory(e.target.value)} style={inp}>
                <option value="Starters">Starters</option>
                <option value="Main Course">Main Course</option>
                <option value="Drinks">Drinks</option>
              </select>
              <button type="submit" style={btn}>+ Add</button>
            </form>
            <div style={grid}>
              {menuList.map((m) => (
                <div key={m.id} style={card}>
                  <small style={{ color: "#ffcc00" }}>{m.category}</small>
                  <h3><div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",margin:"6px 0"}}><img src={getFoodImg(m.itemName)} alt={m.itemName} style={{width:"76px",height:"76px",borderRadius:"14px",objectFit:"cover",border:"2px solid #ffcc00"}} /><span>{m.itemName}</span></div></h3>
                  <p>₹{m.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "tables" && (
          <div style={box}>
            <h2 style={{ color: "#ffcc00", marginTop: 0 }}>Table QR Codes</h2>
            <form onSubmit={addTable} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input placeholder="Table Number (e.g. Table 01)" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} style={inp} required />
              <button type="submit" style={btn}>Generate QR</button>
            </form>
            <div style={grid}>
              {tableList.map((t) => {
                const liveLink = window.location.origin + "/?restaurant=" + user.id + "&table=" + encodeURIComponent(t.tableNumber);
                return (
                  <div key={t.id} style={{ ...card, textAlign: "center" }}>
                    <h3 style={{ color: "#ffcc00" }}>{t.tableNumber}</h3>
                    <div style={{ background: "white", padding: "10px", borderRadius: "10px", display: "inline-block" }}>
                      <QRCodeCanvas value={liveLink} size={120} />
                    </div>
                    <div style={{ marginTop: "10px" }}>
                      <a href={liveLink} target="_blank" rel="noreferrer" style={{ color: "#ffcc00", fontSize: "13px" }}>
                        Open Customer Menu ↗️
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inp = { padding: "12px", borderRadius: "8px", border: "1px solid #334155", background: "#0f172a", color: "white", flex: 1 };const btn = { padding: "10px 18px", borderRadius: "8px", border: "none", background: "#ffcc00", color: "#0f172a", fontWeight: "bold", cursor: "pointer" };
const tabBtn = { padding: "10px 18px", borderRadius: "8px", border: "1px solid #334155", background: "#1e293b", color: "white", cursor: "pointer" };
const box = { background: "#1e293b", padding: "25px", borderRadius: "16px" };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "15px" };
const card = { background: "#0f172a", padding: "18px", borderRadius: "12px", border: "1px solid #334155" };