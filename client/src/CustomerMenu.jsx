



const getFoodImg = (name) => {
  const n = (name || "").toLowerCase();
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext("2d");

  let c1 = "#1e3a8a", tag = "SPECIAL";
  if (n.includes("paneer")) { c1 = "#b45309"; tag = "PANEER"; }
  else if (n.includes("chicken") || n.includes("mutton") || n.includes("gravy")) { c1 = "#991b1b"; tag = "NON-VEG"; }
  else if (n.includes("water") || n.includes("drink") || n.includes("juice")) { c1 = "#0369a1"; tag = "DRINK"; }
  else if (n.includes("biryani") || n.includes("rice")) { c1 = "#854d0e"; tag = "BIRYANI"; }

  const grad = ctx.createLinearGradient(0, 0, 160, 160);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, "#0f172a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 160, 160);

  // Plate base
  ctx.beginPath();
  ctx.ellipse(80, 96, 48, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fill();

  if (tag === "PANEER") {
    // Skewer & Golden Paneer Cubes
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(35, 95); ctx.lineTo(125, 45); ctx.stroke();
    [[55, 82, "#f59e0b"], [78, 69, "#ef4444"], [100, 57, "#fbbf24"]].forEach(([x, y, col]) => {
      ctx.fillStyle = col;
      ctx.fillRect(x - 12, y - 12, 24, 24);
    });
  } else if (tag === "DRINK") {
    // Cold Glass & Straw
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(85, 65); ctx.lineTo(105, 32); ctx.stroke();
    ctx.fillStyle = "rgba(186,230,253,0.85)";
    ctx.beginPath(); ctx.moveTo(60, 50); ctx.lineTo(100, 50); ctx.lineTo(94, 102); ctx.lineTo(66, 102); ctx.closePath(); ctx.fill();
  } else if (tag === "NON-VEG") {
    // Chicken Drumstick
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(92, 58, 22, 8);
    ctx.beginPath(); ctx.arc(114, 58, 6, 0, Math.PI * 2); ctx.arc(114, 66, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ea580c";
    ctx.beginPath(); ctx.ellipse(74, 72, 26, 18, -0.3, 0, Math.PI * 2); ctx.fill();
  } else {
    // Chef Bowl & Steam
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(80, 76, 30, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(68, 56); ctx.lineTo(68, 42); ctx.moveTo(80, 54); ctx.lineTo(80, 38); ctx.moveTo(92, 56); ctx.lineTo(92, 42); ctx.stroke();
  }

  ctx.font = "bold 16px sans-serif";
  ctx.fillStyle = "#f5b942";
  ctx.textAlign = "center";
  ctx.fillText(tag, 80, 140);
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
      <div style={{minHeight:"100vh",backgroundColor: "#060913", backgroundImage: "radial-gradient(circle at top center, rgba(245,185,66,0.18), transparent 50%), linear-gradient(180deg, #090d1a 0%, #04060c 100%)",color:"#fff",padding:"24px",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"system-ui"}}>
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
    <div style={{minHeight:"100vh",backgroundColor: "#060913", backgroundImage: "radial-gradient(circle at top center, rgba(245,185,66,0.18), transparent 50%), linear-gradient(180deg, #090d1a 0%, #04060c 100%)",color:"#fff",paddingBottom:"180px",fontFamily:"system-ui"}}>
      <div style={{background:"#1e293b",borderBottom:"1px solid #334155",padding:"16px 20px"}}>
        <h1 style={{color:"#f5b942",fontSize:"22px",fontWeight:"900",margin:0}}>{restaurantInfo.restaurantName}</h1>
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
                    style={{background:"#f5b942",color:"#000",fontWeight:"bold",padding:"8px 16px",borderRadius:"8px",border:"none",cursor:"pointer"}}
                  >
                    + Add
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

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
                      <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px",fontWeight:"800",fontSize:"13px"}}><span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"22px",height:"22px",borderRadius:"6px",background:"linear-gradient(135deg,#3b82f6,#1d4ed8)",color:"#fff",fontSize:"11px",fontWeight:"900",boxShadow:"0 2px 5px rgba(0,0,0,0.4)"}}>G</span><span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"22px",height:"22px",borderRadius:"6px",background:"linear-gradient(135deg,#9333ea,#581c87)",color:"#fff",fontSize:"11px",fontWeight:"900",boxShadow:"0 2px 5px rgba(0,0,0,0.4)"}}>पे</span><span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"22px",height:"22px",borderRadius:"6px",background:"linear-gradient(135deg,#06b6d4,#0e7490)",color:"#fff",fontSize:"10px",fontWeight:"900",boxShadow:"0 2px 5px rgba(0,0,0,0.4)"}}>UPI</span><span>Pay Online</span></div>
                    </button>
                  )}
                  <button
                    onClick={() => setPaymentMethod("Cash at Counter")}
                    className={`flex-1 py-2 rounded-lg border ${paymentMethod === "Cash at Counter" ? "bg-amber-500 text-slate-950 border-amber-500" : "bg-slate-950 text-slate-300 border-slate-700"}`}
                  >
                    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px",fontWeight:"800",fontSize:"13px"}}><span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"24px",height:"22px",borderRadius:"6px",background:"linear-gradient(135deg,#22c55e,#15803d)",color:"#fff",fontSize:"13px",fontWeight:"900",boxShadow:"0 2px 5px rgba(0,0,0,0.4)"}}>₹</span><span>Cash Counter</span></div>
                  </button>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 rounded-xl flex justify-between px-5"
                >
                  <span>{cartItems.reduce((s, i) => s + i.qty, 0)} Items • ₹{totalAmount}</span>
                  <span>{paymentMethod === "UPI Online" && restaurantInfo.upiId ? "  |   Proceed to Pay →" : "Place Order Now →"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}