import { useState, useEffect } from "react";

export default function CustomerMenu({ restaurantId, tableNumber }) {
  const [restaurantName, setRestaurantName] = useState("");
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [lastBill, setLastBill] = useState(null);

  useEffect(() => {
    fetch("/api/menu/" + restaurantId)
      .then((res) => res.json())
      .then((data) => {
        setRestaurantName("QRIVO Digital Menu");
        setMenu(Array.isArray(data) ? data : []);
      })
      .catch((err) => setRestaurantName("Error: " + err.message));
  }, [restaurantId]);

  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      setCart(cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeOrder = async () => {
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurantId, tableNumber, items: cart, totalAmount }),
      });
      if (res.ok) {
        setLastBill({
          items: cart,
          total: totalAmount,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        });
        setOrderPlaced(true);
        setCart([]);
      } else {
        alert("Order failed");
      }
    } catch (e) {
      alert("Network Error: " + e.message);
    }
  };

  if (orderPlaced) {
    return (
      <div style={{ minHeight: "100vh", background: "#0f172a", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Arial", padding: "20px" }}>
        <div style={{ background: "#1e293b", padding: "35px", borderRadius: "20px", textAlign: "center", maxWidth: "400px", width: "100%", border: "1px solid rgba(255, 204, 0, 0.3)" }}>
          <h1 style={{ color: "#4ade80", marginTop: 0 }}>Order Sent!</h1>
          <p style={{ color: "#cbd5e1" }}>
            Your food for <strong>{tableNumber}</strong> is being prepared.
          </p>

          {lastBill && (
            <div style={{ background: "#0f172a", padding: "18px", borderRadius: "14px", margin: "20px 0", textAlign: "left", border: "1px dashed #475569" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <strong style={{ color: "#ffcc00" }}>DIGITAL BILL RECEIPT</strong>
                <small style={{ color: "#94a3b8" }}>{lastBill.time}</small>
              </div>
              <hr style={{ borderColor: "#334155" }} />
              {lastBill.items.map((i, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", margin: "6px 0", fontSize: "14px" }}>
                  <span>{i.itemName} × {i.qty}</span>
                  <span>₹{i.price * i.qty}</span>
                </div>
              ))}
              <hr style={{ borderColor: "#334155" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold", color: "#4ade80", fontSize: "16px" }}>
                <span>Total Amount</span>
                <span>₹{lastBill.total}</span>
              </div>
            </div>
          )}

          <button onClick={() => setOrderPlaced(false)} style={{ background: "#ffcc00", border: "none", padding: "12px 24px", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", width: "100%" }}>
            Order More Items
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", color: "white", fontFamily: "Arial", padding: "20px" }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h2 style={{ color: "#ffcc00", marginBottom: "5px" }}>{restaurantName || "QRIVO Menu"}</h2>
        <p style={{ color: "#94a3b8", marginTop: 0 }}>Ordering for: {tableNumber}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px", marginTop: "20px" }}>
          {menu.map((item) => (
            <div key={item.id} style={{ background: "#1e293b", padding: "18px", borderRadius: "14px", border: "1px solid #334155" }}>
              <span style={{ color: "#ffcc00", fontSize: "12px", fontWeight: "bold" }}>{item.category}</span>
              <h3 style={{ margin: "8px 0" }}>{item.itemName}</h3>
              <p style={{ color: "#ffcc00", fontWeight: "bold" }}>₹{item.price}</p>
              <button onClick={() => addToCart(item)} style={{ width: "100%", background: "#ffcc00", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
                + Add
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{ background: "#1e293b", padding: "25px", borderRadius: "16px", marginTop: "25px", border: "1px solid #ffcc00" }}>
            <h3 style={{ color: "#ffcc00", marginTop: 0 }}>Your Cart ({tableNumber})</h3>
            {cart.map((c) => (
              <div key={c.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span>{c.itemName} × {c.qty}</span>
                <span>₹{c.price * c.qty}</span>
              </div>
            ))}
            <h3 style={{ color: "#4ade80" }}>Total: ₹{totalAmount}</h3>
            <button onClick={placeOrder} style={{ width: "100%", background: "#ffcc00", border: "none", padding: "14px", borderRadius: "10px", fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}>
              Place Order Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}