
const getSmartFoodPic = (name) => {
  const n = (name || "").toLowerCase();
  const base = ["https:/", "upload.wikimedia.org", "wikipedia", "commons", "thumb", ""].join("/");
  if (n.includes("paneer")) return base + "5/5a/Matar_paneer.jpg/320px-Matar_paneer.jpg";
  if (n.includes("chicken") || n.includes("mutton") || n.includes("gravy")) return base + "3/3c/Chicken_makhani.jpg/320px-Chicken_makhani.jpg";
  if (n.includes("water") || n.includes("drink") || n.includes("juice") || n.includes("cola")) return base + "e/e4/Glass_of_water.jpg/320px-Glass_of_water.jpg";
  if (n.includes("biryani") || n.includes("rice")) return base + "c/cf/Biryani_Home.jpg/320px-Biryani_Home.jpg";
  if (n.includes("pizza")) return base + "a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/320px-Eq_it-na_pizza-margherita_sep2005_sml.jpg";
  if (n.includes("burger")) return base + "0/0b/RedDot_Burger.jpg/320px-RedDot_Burger.jpg";
  if (n.includes("dosa") || n.includes("idli")) return base + "8/8f/Rava_Dosa.jpg/320px-Rava_Dosa.jpg";
  if (n.includes("coffee") || n.includes("tea") || n.includes("chai")) return base + "4/45/A_small_cup_of_coffee.JPG/320px-A_small_cup_of_coffee.JPG";
  return base + "6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg/320px-Good_Food_Display_-_NCI_Visuals_Online.jpg";
};

import { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";


const getDishImg = (name) => {
  const n = (name || "").toLowerCase();
  if (n.includes("paneer")) return "https://unsplash.com";
  if (n.includes("biryani") || n.includes("rice")) return "https://unsplash.com";
  if (n.includes("burger")) return "https://unsplash.com";
  if (n.includes("pizza")) return "https://unsplash.com";
  if (n.includes("dosa") || n.includes("idli")) return "https://unsplash.com";
  if (n.includes("coffee") || n.includes("tea") || n.includes("chai")) return "https://unsplash.com";
  if (n.includes("momos") || n.includes("noodle")) return "https://unsplash.com";
  if (n.includes("chicken") || n.includes("mutton")) return "https://unsplash.com";
  if (n.includes("cake") || n.includes("ice") || n.includes("sweet") || n.includes("gulab")) return "https://unsplash.com";
  return "https://unsplash.com";
};


const getFoodPic = (n) => "https://loremflickr.com" + encodeURIComponent((n || "food").split(" ")[0]) + ",indian,food";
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
                <div style={{display:"flex",alignItems:"center",gap:"12px"}}><img src={getSmartFoodPic(typeof m !== "undefined" ? m.itemName : item.itemName)} alt=<div style={{display:"flex",alignItems:"center",gap:"14px"}}><img src={getFoodPic(item.itemName)} onError={(e)=>{e.target.src="https://pexels.com"}} alt={item.itemName} style={{width:"72px",height:"72px",borderRadius:"12px",objectFit:"cover",border:"1px solid #334155"}} /><span>{item.itemName}</span></div> style={{width:"76px",height:"76px",borderRadius:"12px",objectFit:"cover",border:"1px solid #334155"}} /><div><span style={{fontSize:"11px",background:"#0f172a",color:"#ffcc00",padding:"2px 8px",borderRadius:"6px",fontWeight:"bold"}}>{item.category}</span>
                <div style={{display:"flex",alignItems:"center",gap:"14px",margin:"8px 0"}}><img src={getSmartFoodPic(typeof m !== "undefined" ? m.itemName : item.itemName)} onError={(e)=>{e.target.src="https://pexels.com"}} alt={item.itemName} style={{width:"72px",height:"72px",borderRadius:"12px",objectFit:"cover",border:"1px solid #334155"}} /><h3 style={{margin:0,fontSize:"18px",fontWeight:"bold"}}>{item.itemName}</h3></div>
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