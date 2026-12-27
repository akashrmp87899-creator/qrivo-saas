const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const JWT_SECRET = "qrivo_super_secret_key_2026";
const MONGO_URI = "mongodb+srv://akashrmp87899_db_user:qLaTI8tK6TLmTvwa@cluster0.4lljbkf.mongodb.net/qrivo?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas Cloud!"))
  .catch((err) => console.error("MongoDB Error:", err));

// MongoDB Schemas
const Restaurant = mongoose.model("Restaurant", new mongoose.Schema({
  restaurantName: String,
  ownerName: String,
  email: { type: String, unique: true },
  password: String,
  upiId: { type: String, default: "" }, themeColor: { type: String, default: "#ffcc00" }, logoUrl: { type: String, default: "" }, bgImageUrl: { type: String, default: "" },
}));

const MenuItem = mongoose.model("MenuItem", new mongoose.Schema({
  restaurantId: String,
  itemName: String,
  price: Number,
  category: String,
}));

const Table = mongoose.model("Table", new mongoose.Schema({
  restaurantId: String,
  tableNumber: String,
}));

const Order = mongoose.model("Order", new mongoose.Schema({
  restaurantId: String,
  tableNumber: String,
  items: Array,
  totalAmount: Number,
  paymentMethod: { type: String, default: "Cash at Counter" },
  status: { type: String, default: "Pending" },
  time: String,
}, { timestamps: true }));

// 1. Restaurant Registration
app.post("/api/auth/register", async (req, res) => {
  try {
    const { restaurantName, ownerName, email, password } = req.body;
    if (!restaurantName || !ownerName || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const existing = await Restaurant.findOne({ email });
    if (existing) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await Restaurant.create({ restaurantName, ownerName, email, password: hashedPassword });
    res.status(201).json({ message: "Restaurant registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 2. Restaurant Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const restaurant = await Restaurant.findOne({ email });
    if (!restaurant || !(await bcrypt.compare(password, restaurant.password))) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign({ id: restaurant._id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      restaurant: {
        id: restaurant._id,
        restaurantName: restaurant.restaurantName,
        ownerName: restaurant.ownerName,
        upiId: restaurant.upiId, themeColor: restaurant.themeColor || "#ffcc00", logoUrl: restaurant.logoUrl || "", bgImageUrl: restaurant.bgImageUrl || "" || "",
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 2B. Save or Fetch Restaurant Payment Settings (UPI ID)
app.put("/api/restaurant/:restaurantId/upi", async (req, res) => {
  try {
    const updated = await Restaurant.findByIdAndUpdate(
      req.params.restaurantId,
      { upiId: req.body.upiId },
      { new: true }
    );
    res.json({ upiId: updated.upiId });
  } catch (err) {
    res.status(500).json({ error: "Failed to save UPI ID" });
  }
});

app.get("/api/restaurant/:restaurantId", async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.restaurantId);
    if (!restaurant) return res.status(404).json({ error: "Not found" });
    res.json({
      restaurantName: restaurant.restaurantName,
      upiId: restaurant.upiId, themeColor: restaurant.themeColor || "#ffcc00", logoUrl: restaurant.logoUrl || "", bgImageUrl: restaurant.bgImageUrl || "" || "",
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 3. Digital Menu APIs
app.post("/api/menu", async (req, res) => {
  const { restaurantId, itemName, price, category } = req.body;
  const item = await MenuItem.create({
    restaurantId: String(restaurantId),
    itemName,
    price: Number(price),
    category: category || "Main Course",
  });
  res.status(201).json({ ...item.toObject(), id: item._id });
});

app.get("/api/menu/:restaurantId", async (req, res) => {
  const items = await MenuItem.find({ restaurantId: String(req.params.restaurantId) });
  res.json(items.map((i) => ({ ...i.toObject(), id: i._id })));
});

// 4. Table & QR Code APIs
app.post("/api/tables", async (req, res) => {
  const { restaurantId, tableNumber } = req.body;
  const table = await Table.create({ restaurantId: String(restaurantId), tableNumber });
  res.status(201).json({ ...table.toObject(), id: table._id });
});

app.get("/api/tables/:restaurantId", async (req, res) => {
  const resTables = await Table.find({ restaurantId: String(req.params.restaurantId) });
  res.json(resTables.map((t) => ({ ...t.toObject(), id: t._id })));
});

// 5. Customer Orders & Kitchen Status APIs
app.post("/api/orders", async (req, res) => {
  const { restaurantId, tableNumber, items, totalAmount, paymentMethod } = req.body;
  const order = await Order.create({
    restaurantId: String(restaurantId),
    tableNumber,
    items,
    totalAmount,
    paymentMethod: paymentMethod || "Cash at Counter",
    status: "Pending",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  });
  res.status(201).json({ ...order.toObject(), id: order._id });
});

app.get("/api/orders/:restaurantId", async (req, res) => {
  const resOrders = await Order.find({ restaurantId: String(req.params.restaurantId) }).sort({ createdAt: -1 });
  res.json(resOrders.map((o) => ({ ...o.toObject(), id: o._id })));
});

app.put("/api/orders/:orderId/status", async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.orderId, { status: req.body.status }, { new: true });
  res.json(order ? { ...order.toObject(), id: order._id } : {});
});

// Serve React Frontend
app.use(express.static(path.join(__dirname, "../client/dist")));
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`QRIVO Server running on port ${PORT}`);
});