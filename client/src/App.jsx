import QRCode from "qrcode";

const downloadQrCard = (tableObj, resName) => {
  const svgEl = document.getElementById("qr-svg-" + tableObj.id);
  if (!svgEl) return alert("QR not ready");
  
  const img = new Image(); img.crossOrigin = "anonymous";
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 500;
    canvas.height = 660;
    const ctx = canvas.getContext("2d");

    // Dark luxury card background & gold border
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 500, 660);
    ctx.strokeStyle = "#ffcc00";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 464, 624);

    // Restaurant Name
    ctx.fillStyle = "#ffcc00";
    ctx.font = "bold 34px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText((resName || "QRIVO").toUpperCase(), 250, 82);

    // Table Badge
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(140, 105, 220, 46);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText(tableObj.tableNumber, 250, 136);

    // White QR Box
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(110, 180, 280, 280);
    ctx.drawImage(img, 125, 195, 250, 250);

    // Instructions & Branding
    ctx.fillStyle = "#4ade80";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("SCAN TO VIEW MENU & ORDER", 250, 515);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "18px sans-serif";
    ctx.fillText("Instant Order • Digital Bill • UPI Pay", 250, 550);
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText("©️ 2026 QRIVO • Founded by Akash", 250, 610);

    const a = document.createElement("a");
    a.download = (resName + "_" + tableObj.tableNumber + "_QR_Card.png").replace(/\s+/g, "_");
    a.href = canvas.toDataURL("image/png");
    a.click();
  };
  if (qrEl.tagName.toLowerCase() === "canvas") { img.src = qrEl.toDataURL("image/png"); } else if (qrEl.tagName.toLowerCase() === "img") { img.src = qrEl.src + (qrEl.src.includes("?") ? "&" : "?") + "t=" + Date.now(); } else { const s = new XMLSerializer().serializeToString(qrEl); img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(s))); }
};






const getFoodImg = (name) => {
  const n = (name || "").toLowerCase();
  const canvas = document.createElement("canvas");
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");

  let topCol = "#1d4ed8", botCol = "#090d16", tag = "CHEF SPECIAL", dishType = "bowl";
  if (n.includes("paneer")) { topCol = "#d97706"; botCol = "#271003"; tag = "PANEER"; dishType = "paneer"; }
  else if (n.includes("fish")) { topCol = "#0284c7"; botCol = "#081c2e"; tag = "FISH"; dishType = "fish"; }
  else if (n.includes("chicken") || n.includes("mutton") || n.includes("gravy")) { topCol = "#dc2626"; botCol = "#2b0909"; tag = "NON-VEG"; dishType = "chicken"; }
  else if (n.includes("pizza")) { topCol = "#ea580c"; botCol = "#2b0d03"; tag = "PIZZA"; dishType = "pizza"; }
  else if (n.includes("roll") || n.includes("egg")) { topCol = "#ca8a04"; botCol = "#261802"; tag = "ROLL"; dishType = "roll"; }
  else if (n.includes("water")) { topCol = "#0284c7"; botCol = "#081c2e"; tag = "WATER"; dishType = "water"; }
  else if (n.includes("drink") || n.includes("cola") || n.includes("pepsi") || n.includes("coke") || n.includes("sprite")) { topCol = "#dc2626"; botCol = "#260808"; tag = "COLD DRINK"; dishType = "colddrink"; }

  const bg = ctx.createRadialGradient(120, 90, 15, 120, 120, 150);
  bg.addColorStop(0, topCol);
  bg.addColorStop(1, botCol);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 240, 240);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.75)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 12;
  ctx.beginPath();
  ctx.ellipse(120, 148, 82, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#e2e8f0";
  ctx.fill();
  ctx.restore();

  const plateGrad = ctx.createLinearGradient(40, 125, 200, 165);
  plateGrad.addColorStop(0, "#ffffff");
  plateGrad.addColorStop(1, "#94a3b8");
  ctx.beginPath();
  ctx.ellipse(120, 145, 76, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = plateGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(120, 145, 58, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#cbd5e1";
  ctx.fill();

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 6;

  if (dishType === "paneer") {
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(45, 140); ctx.lineTo(195, 65); ctx.stroke();
    [[78, 122, "#fbbf24", "#b45309"], [115, 103, "#ef4444", "#991b1b"], [152, 85, "#f59e0b", "#78350f"]].forEach(([x, y, c1, c2]) => {
      const g = ctx.createLinearGradient(x - 18, y - 18, x + 18, y + 18);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 8); ctx.fill();
    });
  } else if (dishType === "pizza") {
    const pz = ctx.createLinearGradient(70, 60, 170, 145);
    pz.addColorStop(0, "#fde047"); pz.addColorStop(1, "#d97706");
    ctx.fillStyle = pz;
    ctx.beginPath(); ctx.moveTo(120, 58); ctx.lineTo(175, 138); ctx.quadraticCurveTo(120, 155, 65, 138); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 11; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(66, 138); ctx.quadraticCurveTo(120, 155, 174, 138); ctx.stroke();
    [[120, 92], [102, 120], [138, 120], [120, 130]].forEach(([px, py]) => {
      ctx.fillStyle = "#b91c1c";
      ctx.beginPath(); ctx.ellipse(px, py, 10, 7, 0, 0, Math.PI * 2); ctx.fill();
    });
  } else if (dishType === "fish") {
    const fg = ctx.createLinearGradient(65, 85, 175, 135);
    fg.addColorStop(0, "#fb923c"); fg.addColorStop(0.5, "#ea580c"); fg.addColorStop(1, "#7c2d12");
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(112, 115, 48, 24, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(154, 112); ctx.lineTo(182, 92); ctx.lineTo(178, 132); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(82, 110, 4, 0, Math.PI * 2); ctx.fill();
  } else if (dishType === "chicken") {
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.roundRect(136, 94, 34, 12, 6); ctx.fill();
    ctx.beginPath(); ctx.arc(170, 94, 8, 0, Math.PI * 2); ctx.arc(170, 106, 8, 0, Math.PI * 2); ctx.fill();
    const cg = ctx.createRadialGradient(95, 102, 6, 105, 112, 42);
    cg.addColorStop(0, "#fb923c"); cg.addColorStop(0.6, "#c2410c"); cg.addColorStop(1, "#451a03");
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(105, 114, 40, 26, -0.25, 0, Math.PI * 2); ctx.fill();
  } else if (dishType === "roll") {
    const rg = ctx.createLinearGradient(70, 80, 170, 135);
    rg.addColorStop(0, "#fde68a"); rg.addColorStop(0.5, "#d97706"); rg.addColorStop(1, "#78350f");
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.roundRect(68, 92, 104, 42, 20); ctx.fill();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath(); ctx.ellipse(74, 113, 10, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.arc(72, 108, 6, 0, Math.PI * 2); ctx.fill();
  } else if (dishType === "water") {
    // 3D Crystal Mineral Water Bottle
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.roundRect(108, 46, 24, 10, 3); ctx.fill();
    const wg = ctx.createLinearGradient(96, 56, 144, 146);
    wg.addColorStop(0, "rgba(186,230,253,0.95)"); wg.addColorStop(1, "rgba(14,165,233,0.9)");
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.roundRect(96, 66, 48, 80, 12); ctx.fill();
    ctx.beginPath(); ctx.moveTo(108, 56); ctx.lineTo(132, 56); ctx.lineTo(142, 68); ctx.lineTo(98, 68); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#0369a1"; ctx.fillRect(96, 94, 48, 22);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("PURE H2O", 120, 109);
  } else if (dishType === "colddrink") {
    // 3D Chilled Cola Bottle with Fizz Bubbles & Straw
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(120, 52); ctx.lineTo(148, 28); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(110, 46, 20, 9);
    const cg = ctx.createLinearGradient(96, 55, 144, 146);
    cg.addColorStop(0, "#b91c1c"); cg.addColorStop(0.5, "#450a0a"); cg.addColorStop(1, "#1c0505");
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.roundRect(96, 70, 48, 76, 14); ctx.fill();
    ctx.beginPath(); ctx.moveTo(110, 55); ctx.lineTo(130, 55); ctx.lineTo(140, 72); ctx.lineTo(100, 72); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.fillRect(96, 94, 48, 22);
    ctx.fillStyle = "#ffcc00"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("CHILLED", 120, 109);
    // Fizz bubbles
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    [[108, 82, 3], [130, 86, 2.5], [114, 126, 3], [128, 132, 2.5]].forEach(([bx, by, br]) => {
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    const bg2 = ctx.createLinearGradient(75, 95, 165, 145);
    bg2.addColorStop(0, "#f59e0b"); bg2.addColorStop(1, "#78350f");
    ctx.fillStyle = bg2;
    ctx.beginPath(); ctx.arc(120, 105, 44, 0, Math.PI); ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.beginPath(); ctx.roundRect(52, 188, 136, 28, 14); ctx.fill();
  ctx.font = "bold 15px sans-serif";
  ctx.fillStyle = "#ffcc00";
  ctx.textAlign = "center";
  ctx.fillText(tag, 120, 207);

  return canvas.toDataURL("image/png");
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
    return (<div style={{ minHeight: "100vh", background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "Arial" }}>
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
                      </a><br/><button onClick={async (e) => {
    const cardBox = e.target.parentElement.parentElement;
    const linkEl = cardBox.querySelector("a");
    const qrUrl = linkEl ? linkEl.href : window.location.href;
    const rName = (typeof user !== "undefined" && user?.restaurantName) ? user.restaurantName : "QRIVO";
    const tName = cardBox.querySelector("h3,h4,strong")?.innerText || "Table QR";

    const canvas = document.createElement("canvas");
    canvas.width = 500; canvas.height = 660;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, 500, 660);
    ctx.strokeStyle = "#ffcc00"; ctx.lineWidth = 10; ctx.strokeRect(18, 18, 464, 624);
    ctx.fillStyle = "#ffcc00"; ctx.font = "bold 32px sans-serif"; ctx.textAlign = "center";
    ctx.fillText(rName.toUpperCase(), 250, 82);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(140, 105, 220, 46);
    ctx.fillStyle = "#ffffff"; ctx.font = "bold 24px sans-serif"; ctx.fillText(tName, 250, 136);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(110, 180, 280, 280);

    const qrCanvas = document.createElement("canvas");
    await QRCode.toCanvas(qrCanvas, qrUrl, { width: 250, margin: 1 });
    ctx.drawImage(qrCanvas, 125, 195, 250, 250);

    ctx.fillStyle = "#4ade80"; ctx.font = "bold 23px sans-serif"; ctx.fillText("SCAN TO VIEW MENU & ORDER", 250, 515);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "18px sans-serif"; ctx.fillText("Instant Order • Digital Bill • UPI Pay", 250, 550);
    ctx.fillStyle = "#64748b"; ctx.font = "bold 15px sans-serif"; ctx.fillText("Powered by QRIVO", 250, 610);

    const a = document.createElement("a");
    a.download = (rName + "_" + tName + "_QR_Card.png").replace(/\s+/g, "_");
    a.href = canvas.toDataURL("image/png");
    a.click();
  }} style={{marginTop:"12px",width:"100%",background:"#10b981",color:"#000",fontWeight:"bold",padding:"10px 14px",borderRadius:"10px",border:"none",cursor:"pointer",fontSize:"13px"}}>⬇ Download Table QR Card</button>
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