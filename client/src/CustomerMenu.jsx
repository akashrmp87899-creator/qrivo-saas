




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
      <div style={{minHeight:"100vh",background:"#0f172a",color:"#fff",padding:"24px",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"system-ui"}}>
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
    <div style={{minHeight:"100vh",background:"#0f172a",color:"#fff",paddingBottom:"180px",fontFamily:"system-ui"}}>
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