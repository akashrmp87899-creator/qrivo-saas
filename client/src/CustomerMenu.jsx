





const getFoodImg = (name) => {
  const raw = (name || "Special").trim();
  const n = raw.toLowerCase();
  const canvas = document.createElement("canvas");
  canvas.width = 240;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");

  // Auto-generate unique rich 3D theme color from any dish name
  let hash = 0;
  for (let i = 0; i < n.length; i++) hash = n.charCodeAt(i) + ((hash << 5) - hash);
  const palettes = [
    ["#d97706", "#271003"], ["#dc2626", "#2b0909"], ["#0284c7", "#081c2e"],
    ["#059669", "#052218"], ["#7c3aed", "#1d0b3b"], ["#ea580c", "#2b0d03"],
    ["#db2777", "#2d0719"], ["#0891b2", "#061e26"]
  ];
  let [topCol, botCol] = palettes[Math.abs(hash) % palettes.length];

  // Smart shape & tag detection for ANY dish
  const shortTag = raw.replace(/[0-9]+(ml|g|kg|pcs)?/gi, "").trim().split(" ").slice(0, 2).join(" ").toUpperCase() || "SPECIAL";
  let shape = "platter";
  if (n.includes("water")) { topCol = "#0284c7"; botCol = "#081c2e"; shape = "water"; }
  else if (n.includes("drink") || n.includes("cola") || n.includes("pepsi") || n.includes("coke") || n.includes("sprite") || n.includes("juice") || n.includes("shake") || n.includes("lassi")) { topCol = "#dc2626"; botCol = "#260808"; shape = "colddrink"; }
  else if (n.includes("tea") || n.includes("chai") || n.includes("coffee") || n.includes("soup")) { topCol = "#92400e"; botCol = "#240e04"; shape = "cup"; }
  else if (n.includes("pizza")) { topCol = "#ea580c"; botCol = "#2b0d03"; shape = "pizza"; }
  else if (n.includes("burger") || n.includes("sandwich") || n.includes("vada pav")) { topCol = "#b45309"; botCol = "#261103"; shape = "burger"; }
  else if (n.includes("noodle") || n.includes("chowmein") || n.includes("pasta") || n.includes("maggi")) { topCol = "#d97706"; botCol = "#271003"; shape = "noodles"; }
  else if (n.includes("momo") || n.includes("dumpling") || n.includes("idli") || n.includes("rasgulla") || n.includes("gulab")) { topCol = "#059669"; botCol = "#052218"; shape = "dumplings"; }
  else if (n.includes("paneer") || n.includes("tikka") || n.includes("kebab") || n.includes("chaap")) { topCol = "#d97706"; botCol = "#271003"; shape = "skewer"; }
  else if (n.includes("chicken") || n.includes("mutton") || n.includes("leg") || n.includes("tandoori")) { topCol = "#dc2626"; botCol = "#2b0909"; shape = "drumstick"; }
  else if (n.includes("fish") || n.includes("prawn")) { topCol = "#0284c7"; botCol = "#081c2e"; shape = "fish"; }
  else if (n.includes("roll") || n.includes("wrap") || n.includes("shawarma") || n.includes("dosa")) { topCol = "#ca8a04"; botCol = "#261802"; shape = "roll"; }
  else if (n.includes("biryani") || n.includes("rice") || n.includes("pulao") || n.includes("thali") || n.includes("dal") || n.includes("curry") || n.includes("gravy") || n.includes("masala") || n.includes("kadhai")) { shape = "royalbowl"; }

  // 3D Studio Backdrop
  const bg = ctx.createRadialGradient(120, 85, 15, 120, 120, 155);
  bg.addColorStop(0, topCol);
  bg.addColorStop(1, botCol);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 240, 240);

  // 3D Floating Luxury Plate
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.8)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 12;
  ctx.beginPath(); ctx.ellipse(120, 150, 84, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#e2e8f0"; ctx.fill();
  ctx.restore();

  const plate = ctx.createLinearGradient(40, 125, 200, 165);
  plate.addColorStop(0, "#ffffff"); plate.addColorStop(1, "#94a3b8");
  ctx.beginPath(); ctx.ellipse(120, 146, 78, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = plate; ctx.fill();

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 6;

  if (shape === "water") {
    ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.roundRect(108, 44, 24, 10, 3); ctx.fill();
    const wg = ctx.createLinearGradient(96, 54, 144, 146);
    wg.addColorStop(0, "rgba(186,230,253,0.95)"); wg.addColorStop(1, "rgba(14,165,233,0.9)");
    ctx.fillStyle = wg; ctx.beginPath(); ctx.roundRect(96, 66, 48, 80, 12); ctx.fill();
    ctx.beginPath(); ctx.moveTo(108, 54); ctx.lineTo(132, 54); ctx.lineTo(142, 68); ctx.lineTo(98, 68); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#0369a1"; ctx.fillRect(96, 94, 48, 22);
    ctx.fillStyle = "#fff"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("PURE H2O", 120, 109);
  } else if (shape === "colddrink") {
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(120, 50); ctx.lineTo(148, 26); ctx.stroke();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(110, 44, 20, 9);
    const cg = ctx.createLinearGradient(96, 54, 144, 146);
    cg.addColorStop(0, "#b91c1c"); cg.addColorStop(0.5, "#450a0a"); cg.addColorStop(1, "#1c0505");
    ctx.fillStyle = cg; ctx.beginPath(); ctx.roundRect(96, 70, 48, 76, 14); ctx.fill();
    ctx.beginPath(); ctx.moveTo(110, 54); ctx.lineTo(130, 54); ctx.lineTo(140, 72); ctx.lineTo(100, 72); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.fillRect(96, 94, 48, 22);
    ctx.fillStyle = "#ffcc00"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("CHILLED", 120, 109);
  } else if (shape === "pizza") {
    const pz = ctx.createLinearGradient(70, 58, 170, 145);
    pz.addColorStop(0, "#fde047"); pz.addColorStop(1, "#d97706");
    ctx.fillStyle = pz; ctx.beginPath(); ctx.moveTo(120, 56); ctx.lineTo(175, 138); ctx.quadraticCurveTo(120, 155, 65, 138); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 11; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(66, 138); ctx.quadraticCurveTo(120, 155, 174, 138); ctx.stroke();
    [[120, 92], [102, 120], [138, 120]].forEach(([px, py]) => { ctx.fillStyle = "#b91c1c"; ctx.beginPath(); ctx.ellipse(px, py, 10, 7, 0, 0, Math.PI * 2); ctx.fill(); });
  } else if (shape === "burger") {
    ctx.fillStyle = "#d97706"; ctx.beginPath(); ctx.arc(120, 96, 42, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#22c55e"; ctx.fillRect(74, 96, 92, 8);
    ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.roundRect(76, 104, 88, 16, 6); ctx.fill();
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.roundRect(78, 120, 84, 16, 8); ctx.fill();
  } else if (shape === "noodles") {
    ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(75, 58); ctx.lineTo(165, 86); ctx.moveTo(82, 46); ctx.lineTo(168, 82); ctx.stroke();
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(120, 98, 28, Math.PI, 0); ctx.stroke();
    const nb = ctx.createLinearGradient(75, 98, 165, 145);
    nb.addColorStop(0, "#dc2626"); nb.addColorStop(1, "#450a0a");
    ctx.fillStyle = nb; ctx.beginPath(); ctx.arc(120, 100, 44, 0, Math.PI); ctx.fill();
  } else if (shape === "dumplings") {
    [[96, 122], [144, 122], [120, 96]].forEach(([mx, my]) => {
      const mg = ctx.createRadialGradient(mx - 6, my - 6, 4, mx, my, 24);
      mg.addColorStop(0, "#ffffff"); mg.addColorStop(1, "#94a3b8");
      ctx.fillStyle = mg; ctx.beginPath(); ctx.ellipse(mx, my, 22, 16, 0, 0, Math.PI * 2); ctx.fill();
    });
  } else if (shape === "skewer") {
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(45, 140); ctx.lineTo(195, 65); ctx.stroke();
    [[78, 122, "#fbbf24"], [115, 103, "#ef4444"], [152, 85, "#f59e0b"]].forEach(([x, y, col]) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 8); ctx.fill();
    });
  } else if (shape === "drumstick") {
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(136, 94, 34, 12, 6); ctx.fill();
    const cg = ctx.createRadialGradient(95, 102, 6, 105, 112, 42);
    cg.addColorStop(0, "#fb923c"); cg.addColorStop(1, "#451a03");
    ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(105, 114, 40, 26, -0.25, 0, Math.PI * 2); ctx.fill();
  } else if (shape === "fish") {
    const fg = ctx.createLinearGradient(65, 85, 175, 135);
    fg.addColorStop(0, "#fb923c"); fg.addColorStop(1, "#7c2d12");
    ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(112, 115, 48, 24, -0.1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(154, 112); ctx.lineTo(182, 92); ctx.lineTo(178, 132); ctx.closePath(); ctx.fill();
  } else if (shape === "roll") {
    const rg = ctx.createLinearGradient(70, 80, 170, 135);
    rg.addColorStop(0, "#fde68a"); rg.addColorStop(1, "#78350f");
    ctx.fillStyle = rg; ctx.beginPath(); ctx.roundRect(68, 92, 104, 42, 20); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.ellipse(74, 113, 10, 17, 0, 0, Math.PI * 2); ctx.fill();
  } else if (shape === "cup") {
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.roundRect(92, 82, 56, 62, 14); ctx.fill();
    ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(148, 112, 14, -1.4, 1.4); ctx.stroke();
  } else {
    // Universal 3D Royal Platter with Dome, Garnish & Hot Steam for ANY dish
    const dome = ctx.createRadialGradient(105, 92, 8, 120, 112, 50);
    dome.addColorStop(0, "#fbbf24"); dome.addColorStop(0.6, "#ea580c"); dome.addColorStop(1, "#7c2d12");
    ctx.fillStyle = dome;
    ctx.beginPath(); ctx.arc(120, 128, 46, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath(); ctx.ellipse(114, 92, 10, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(128, 92, 10, 5, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 3; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(104, 72); ctx.quadraticCurveTo(98, 58, 106, 44); ctx.moveTo(120, 68); ctx.quadraticCurveTo(126, 54, 118, 40); ctx.moveTo(136, 72); ctx.quadraticCurveTo(130, 58, 138, 44); ctx.stroke();
  }
  ctx.restore();

  // Dynamic 3D Dish Name Badge
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.beginPath(); ctx.roundRect(34, 186, 172, 30, 15); ctx.fill();
  ctx.font = "bold 13px sans-serif";
  ctx.fillStyle = "#ffcc00";
ctx.textAlign = "center";
  ctx.fillText(shortTag, 120, 206);

  return canvas.toDataURL("image/png");
};

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function CustomerMenu({ restaurantId, tableNumber }) {
  const [menu, setMenu] = useState([]);
  const [restaurantInfo, setRestaurantInfo] = useState({ restaurantName: "QRIVO Restaurant", upiId: "" });
  const [cart, setCart] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("UPI Online");
  const [showUpiBox, setShowUpiBox] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    fetch(`/api/menu/${restaurantId}`)
      .then((res) => res.json())
      .then((data) => setMenu(data));

    fetch(`/api/restaurant/${restaurantId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.restaurantName) setRestaurantInfo(data);
        if (!data.upiId) setPaymentMethod("Cash at Counter");
      });
  }, [restaurantId]);

  const addItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: { ...item, qty: (prev[item.id]?.qty || 0) + 1 },
    }));
  };

  const removeItem = (item) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[item.id].qty > 1) updated[item.id].qty -= 1;
      else delete updated[item.id];
      return updated;
    });
  };

  const cartItems = Object.values(cart);
  const totalAmount = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const upiLink = restaurantInfo.upiId
    ? `upi://pay?pa=${encodeURIComponent(restaurantInfo.upiId)}&pn=${encodeURIComponent(restaurantInfo.restaurantName)}&am=${totalAmount}&cu=INR`
    : "";

  const handleCheckout = () => {
    if (paymentMethod === "UPI Online" && restaurantInfo.upiId && !showUpiBox) {
      setShowUpiBox(true);
      return;
    }
    placeOrder(paymentMethod === "UPI Online" && restaurantInfo.upiId ? "UPI Paid" : "Cash at Counter");
  };

  const placeOrder = async (finalPaymentMode) => {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        restaurantId,
        tableNumber,
        items: cartItems,
        totalAmount,
        paymentMethod: finalPaymentMode,
      }),
    });
    const data = await res.json();
    setOrderPlaced(data);
    setCart({});
    setShowUpiBox(false);
  };

  if (orderPlaced) {
    return (
      <div style={{minHeight:"100vh",backgroundColor: "#060913", backgroundImage: menuData?.bgImageUrl ? "linear-gradient(rgba(6,9,19,0.80), rgba(6,9,19,0.92)), url(" + menuData.bgImageUrl + ")" : "radial-gradient(circle at top center, " + (menuData?.themeColor || "#ffcc00") + "25, transparent 50%), linear-gradient(180deg, #090d1a 0%, #04060c 100%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed",color:"#fff",padding:"24px",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"system-ui"}}>
        <div className="bg-slate-900 border border-emerald-500/40 p-6 rounded-2xl max-w-md w-full text-center">
          <div className="text-4xl mb-2">✅</div>
          <h2 className="text-2xl font-bold text-emerald-400">Order Sent to Kitchen!</h2>
          <p className="text-slate-400 text-sm mt-1">
            {restaurantInfo.restaurantName} • {orderPlaced.tableNumber}
          </p>
          <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-400">
            Payment: {orderPlaced.paymentMethod}
          </span>
          <div className="bg-slate-950 p-4 rounded-xl my-4 text-left text-sm space-y-2">
            <p className="font-bold text-amber-400 border-b border-slate-800 pb-2">Digital Bill Receipt</p>
            {orderPlaced.items.map((i, idx) => (
              <div key={idx} className="flex justify-between">
                <span>{i.itemName} x{i.qty}</span>
                <span>₹{i.price * i.qty}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold text-base border-t border-slate-800 pt-2 text-emerald-400">
              <span>Total Paid / Payable</span>
              <span>₹{orderPlaced.totalAmount}</span>
            </div>
          </div>
          <button
            onClick={() => setOrderPlaced(null)}
            className="w-full bg-amber-500 text-slate-950 font-bold py-3 rounded-xl"
          >
            Order More Items
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{minHeight:"100vh",backgroundColor: "#060913", backgroundImage: menuData?.bgImageUrl ? "linear-gradient(rgba(6,9,19,0.80), rgba(6,9,19,0.92)), url(" + menuData.bgImageUrl + ")" : "radial-gradient(circle at top center, " + (menuData?.themeColor || "#ffcc00") + "25, transparent 50%), linear-gradient(180deg, #090d1a 0%, #04060c 100%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed",color:"#fff",paddingBottom:"180px",fontFamily:"system-ui"}}>
      <div style={{background:"#1e293b",borderBottom:"1px solid #334155",padding:"16px 20px"}}>
        <h1 style={{color:"#ffcc00",fontSize:"22px",fontWeight:"900",margin:0}}>{restaurantInfo.restaurantName}</h1>
        <p className="text-xs text-slate-400">
          Ordering for: <span className="text-white font-bold">{tableNumber}</span>
        </p>
      </div>

      <div className="p-4 max-w-lg mx-auto space-y-3">
        {menu.length === 0 ? (
          <p className="text-center text-slate-500 py-12">Menu is empty right now.</p>
        ) : (
          menu.map((item) => (
            <div key={item.id} style={{background:"#1e293b",border:"1px solid #334155",padding:"16px",borderRadius:"14px",margin:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <span className="text-[11px] bg-slate-800 text-amber-400 px-2 py-0.5 rounded">{item.category}</span>
                <div style={{display:"flex",alignItems:"center",gap:"12px",margin:"6px 0"}}><img src={getFoodImg(item.itemName)} alt={item.itemName} style={{width:"70px",height:"70px",borderRadius:"12px",objectFit:"cover",border:"1px solid #334155"}} /><h3 style={{margin:0,fontSize:"17px"}}>{item.itemName}</h3></div>
                <p className="text-emerald-400 font-bold">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                {cart[item.id] ? (
                  <div className="flex items-center gap-3 bg-slate-800 px-3 py-1.5 rounded-lg">
                    <button onClick={() => removeItem(item)} className="text-amber-400 font-bold text-lg">-</button>
                    <span className="font-bold">{cart[item.id].qty}</span>
                    <button onClick={() => addItem(item)} className="text-amber-400 font-bold text-lg">+</button>
                  </div>
                ) : (
                  <button
                    onClick={() => addItem(item)}
                    style={{background:"#ffcc00",color:"#000",fontWeight:"bold",padding:"8px 16px",borderRadius:"8px",border:"none",cursor:"pointer"}}
                  >
                    + Add
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{textAlign:"center",padding:"16px",color:"#64748b",fontSize:"11px"}}>©️ 2026 QRIVO • Founded & Owned by Akash</div>
      {cartItems.length > 0 && (
        <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#1e293b",borderTop:"1px solid #334155",padding:"16px"}}>
          <div className="max-w-lg mx-auto space-y-3">
            {showUpiBox && restaurantInfo.upiId ? (
              <div className="bg-slate-950 border border-amber-500/40 p-4 rounded-2xl text-center space-y-3">
                <p className="text-sm font-bold text-amber-400">
                  Pay ₹{totalAmount} directly to {restaurantInfo.restaurantName}
                </p>
                <div className="bg-white p-3 rounded-xl inline-block">
                  <QRCodeSVG value={upiLink} size={140} />
                </div>
                <p className="text-xs text-slate-400">UPI ID: {restaurantInfo.upiId}</p>
                <div className="flex gap-2">
                  <a
                    href={upiLink}
                    className="flex-1 bg-blue-600 text-white font-bold py-2.5 rounded-xl text-sm text-center"
                  >
                    Open GPay / PhonePe
                  </a>
                  <button
                    onClick={() => placeOrder("UPI Paid")}
                    className="flex-1 bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-xl text-sm"
                  >
                    I Have Paid ✓
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex gap-2 text-xs font-bold">
                  {restaurantInfo.upiId && (
                    <button
                      onClick={() => setPaymentMethod("UPI Online")}
                      className={`flex-1 py-2 rounded-lg border ${paymentMethod === "UPI Online" ? "bg-amber-500 text-slate-950 border-amber-500" : "bg-slate-950 text-slate-300 border-slate-700"}`}
                    >
                      Pay via UPI (GPay/PhonePe)
                    </button>
                  )}
                  <button
                    onClick={() => setPaymentMethod("Cash at Counter")}
                    className={`flex-1 py-2 rounded-lg border ${paymentMethod === "Cash at Counter" ? "bg-amber-500 text-slate-950 border-amber-500" : "bg-slate-950 text-slate-300 border-slate-700"}`}
                  >
                    Pay Cash at Counter
                  </button>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-xl flex justify-between px-5"
                >
                  <span>{cartItems.reduce((s, i) => s + i.qty, 0)} Items • ₹{totalAmount}</span>
                  <span>{paymentMethod === "UPI Online" && restaurantInfo.upiId ? "Proceed to Pay →" : "Place Order Now →"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}