const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const path = require("path");
const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = "qrivo_super_secret_key_2026";
const DB_FILE = "./database.json";

let db = { restaurants: [], menuItems: [], tables: [], orders: [] };
if (fs.existsSync(DB_FILE)) {
  try {
    db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (e) {
    console.log("Creating fresh database...");
  }
}

const saveDB = () => {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
};

const restaurants = db.restaurants;
const menuItems = db.menuItems;
const tables = db.tables;
const orders = db.orders;

app.get("/", (req, res) => {
  res.json({ message: "Welcome to QRIVO Restaurant SaaS API!" });
});

// 1. Restaurant Registration
app.post("/api/auth/register", async (req, res) => {
  try {
    const { restaurantName, ownerName, email, password } = req.body;
    if (!restaurantName || !ownerName || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    if (restaurants.find((r) => r.email === email)) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newRestaurant = {
      id: Date.now().toString(),
      restaurantName,
      ownerName,
      email,
      password: hashedPassword,
    };
    restaurants.push(newRestaurant);
    saveDB();
    res.status(201).json({ message: "Restaurant registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 2. Restaurant Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const restaurant = restaurants.find((r) => r.email === email);
    if (!restaurant || !(await bcrypt.compare(password, restaurant.password))) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign({ id: restaurant.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({
      token,
      restaurant: {
        id: restaurant.id,
        restaurantName: restaurant.restaurantName,
        ownerName: restaurant.ownerName,
      },
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// 3. Public Restaurant Info
app.get("/api/public/restaurant/:id", (req, res) => {
  const restaurant = restaurants.find((r) => String(r.id) === String(req.params.id));
  if (!restaurant) return res.status(404).json({ error: "Restaurant not found" });
  const items = menuItems.filter((m) => String(m.restaurantId) === String(req.params.id));
  res.json({ restaurantName: restaurant.restaurantName, menu: items });
});

// 4. Digital Menu APIs
app.post("/api/menu", (req, res) => {
  const { restaurantId, itemName, price, category } = req.body;
  const newItem = {
    id: Date.now().toString(),
    restaurantId: String(restaurantId),
    itemName,
    price: Number(price),
    category: category || "Main Course",
  };
  menuItems.push(newItem);
  saveDB();
  res.status(201).json(newItem);
});

app.get("/api/menu/:restaurantId", (req, res) => {
  const items = menuItems.filter((m) => String(m.restaurantId) === String(req.params.restaurantId));
  res.json(items);
});

// 5. Table & QR Code APIs
app.post("/api/tables", (req, res) => {
  const { restaurantId, tableNumber } = req.body;
  const newTable = {
    id: Date.now().toString(),
    restaurantId: String(restaurantId),
    tableNumber,
  };
  tables.push(newTable);
  saveDB();
  res.status(201).json(newTable);
});

app.get("/api/tables/:restaurantId", (req, res) => {
  const resTables = tables.filter((t) => String(t.restaurantId) === String(req.params.restaurantId));
  res.json(resTables);
});

// 6. Customer Orders & Kitchen Status APIs
app.post("/api/orders", (req, res) => {
  const { restaurantId, tableNumber, items, totalAmount } = req.body;
  const newOrder = {
    id: Date.now().toString(),
    restaurantId: String(restaurantId),
    tableNumber,
    items,
    totalAmount,
    status: "Pending",
    time: new Date().toLocaleTimeString(),
  };
  orders.unshift(newOrder);
  saveDB();
  res.status(201).json(newOrder);
});

app.get("/api/orders/:restaurantId", (req, res) => {
  const resOrders = orders.filter((o) => String(o.restaurantId) === String(req.params.restaurantId));
  res.json(resOrders);
});

app.put("/api/orders/:orderId/status", (req, res) => {
  const order = orders.find((o) => String(o.id) === String(req.params.orderId));
  if (order) {
    order.status = req.body.status;
    saveDB();
  }
  res.json(order || {});
});

app.use(express.static(path.join(__dirname, "../client/dist")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`QRIVO Server running on http://localhost:${PORT}`);
});