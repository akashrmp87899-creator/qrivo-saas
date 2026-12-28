
const openBrandModal = () => {
  const old = document.getElementById("qrivo-brand-modal");
  if (old) old.remove();
  const u = JSON.parse(localStorage.getItem("user") || "{}");
  let selColor = u.themeColor || "#10b981";
  let selLogo = u.logoUrl || "";
  let selBg = u.bgImageUrl || "";

  const wrap = document.createElement("div");
  wrap.id = "qrivo-brand-modal";
  wrap.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.82);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px;";
  wrap.innerHTML = `
    <div style="background:#0f172a;border:2px solid #8b5cf6;border-radius:16px;padding:22px;max-width:380px;width:100%;color:#fff;font-family:sans-serif;">
      <h3 style="margin:0 0 14px 0;color:#f5b942;text-align:center;">🎨 Restaurant Brand & Gallery</h3>
      <label style="font-size:12px;color:#94a3b8;">1. Theme Color:</label>
      <div style="display:flex;gap:8px;margin:6px 0 14px 0;">
        <button type="button" data-c="#f5b942" style="flex:1;padding:8px;border-radius:8px;border:none;background:#f5b942;color:#000;font-weight:bold;cursor:pointer;">Gold</button>
        <button type="button" data-c="#10b981" style="flex:1;padding:8px;border-radius:8px;border:none;background:#10b981;color:#000;font-weight:bold;cursor:pointer;">Green</button>
        <button type="button" data-c="#f43f5e" style="flex:1;padding:8px;border-radius:8px;border:none;background:#f43f5e;color:#fff;font-weight:bold;cursor:pointer;">Red</button>
        <button type="button" data-c="#38bdf8" style="flex:1;padding:8px;border-radius:8px;border:none;background:#38bdf8;color:#000;font-weight:bold;cursor:pointer;">Blue</button>
      </div>
      <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">2. Choose Logo from Gallery (Optional):</label>
      <input id="qr-logo-file" type="file" accept="image/*" style="width:100%;margin-bottom:12px;font-size:12px;" />
      <label style="font-size:12px;color:#94a3b8;display:block;margin-bottom:4px;">3. Choose Restaurant Background Photo:</label>
      <input id="qr-bg-file" type="file" accept="image/*" style="width:100%;margin-bottom:14px;font-size:12px;" />
      <div style="display:flex;gap:8px;">
        <button id="qr-reset-btn" type="button" style="padding:10px;border-radius:8px;border:1px solid #475569;background:transparent;color:#cbd5e1;cursor:pointer;font-size:12px;">Reset</button>
        <button id="qr-cancel-btn" type="button" style="flex:1;padding:10px;border-radius:8px;border:none;background:#334155;color:#fff;cursor:pointer;">Cancel</button>
        <button id="qr-save-btn" type="button" style="flex:1;padding:10px;border-radius:8px;border:none;background:#10b981;color:#000;font-weight:bold;cursor:pointer;">Save Brand</button>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  wrap.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { selColor = b.getAttribute("data-c"); b.style.outline = "3px solid #fff"; });

  const compressImg = (file, maxW) => new Promise(res => {
    const r = new FileReader();
    r.onload = e => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas");
        const scale = Math.min(1, maxW / im.width);
        c.width = im.width * scale; c.height = im.height * scale;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.8));
      };
      im.src = e.target.result;
    };
    r.readAsDataURL(file);
  });

  document.getElementById("qr-logo-file").onchange = async e => { if (e.target.files[0]) selLogo = await compressImg(e.target.files[0], 200); };
  document.getElementById("qr-bg-file").onchange = async e => { if (e.target.files[0]) selBg = await compressImg(e.target.files[0], 1000); };
  document.getElementById("qr-cancel-btn").onclick = () => wrap.remove();
  document.getElementById("qr-reset-btn").onclick = async () => {
    const token = localStorage.getItem("token");
    await fetch("/api/restaurant/upi", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ themeColor: "#10b981", logoUrl: "", bgImageUrl: "" }) });
    u.themeColor = "#10b981"; u.logoUrl = ""; u.bgImageUrl = "";
    localStorage.setItem("user", JSON.stringify(u));
    window.location.reload();
  };
  document.getElementById("qr-save-btn").onclick = async () => {
    const token = localStorage.getItem("token");
    await fetch("/api/restaurant/upi", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify({ themeColor: selColor, logoUrl: selLogo, bgImageUrl: selBg }) });
    u.themeColor = selColor; u.logoUrl = selLogo; u.bgImageUrl = selBg;
    localStorage.setItem("user", JSON.stringify(u));
    window.location.reload();
  };
};


const safeUser = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw || raw === "undefined" || raw === "null") return {};
    const parsed = JSON.parse(raw);
    return (parsed && typeof parsed === "object") ? parsed : {};
  } catch (e) {
    try { localStorage.removeItem("user"); localStorage.removeItem("token"); } catch (_) {}
    return {};
  }
};
const getActiveBrandColor = () => safeUser().themeColor || "#f5b942";
const getActiveBrandLogo = () => safeUser().logoUrl || "";
const getActiveBrandBg = () => safeUser().bgImageUrl || "";


const sendWhatsAppBill = (order, resName) => {
  const rawPhone = prompt("Enter Customer WhatsApp Number (10 digits):");
  if (!rawPhone) return;
  const digits = rawPhone.replace(/\D/g, "");
  const phone = digits.length === 10 ? "91" + digits : digits;
  const itemsText = (order.items || [])
    .map((i) => "• " + i.itemName + " x" + i.qty + " = ₹" + (i.price * i.qty))
    .join("\n");
  const msg =
    "*" + (resName || "QRIVO RESTAURANT").toUpperCase() + "*\n" +
    "Digital Bill Receipt (" + order.tableNumber + ")\n" +
    "--------------------------\n" +
    itemsText + "\n" +
    "--------------------------\n" +
    "*Total Amount: ₹" + order.totalAmount + "*\n" +
    "Payment: " + (order.paymentMethod || "Cash") + "\n\n" +
    "Thank you for dining with us! 🙏\n_Powered by QRIVO_";
  const finalLink = "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg);
  window.location.assign(finalLink);
};


const playOrderBell = () => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [880, 1174.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.18);
      gain.gain.setValueAtTime(0.3, ctx.currentTime + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.18 + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.18);
      osc.stop(ctx.currentTime + i * 0.18 + 0.65);
    });
  } catch (e) {}
};

const printThermalBill = (order, resName) => {
  const win = window.open("", "_blank", "width=340,height=550");
  if (!win) return alert("Allow popups to print bill");
  const rows = (order.items || []).map(i => `<tr><td>${i.itemName} x${i.qty}</td><td style="text-align:right">₹${i.price * i.qty}</td></tr>`).join("");
  win.document.write(`<html><head><title>Bill - ${order.tableNumber}</title><style>body{font-family:monospace;width:280px;margin:10px auto;color:#000}h2,p{text-align:center;margin:4px 0}table{width:100%;border-top:1px dashed #000;border-bottom:1px dashed #000;margin:10px 0;padding:6px 0}td{padding:3px 0;font-size:13px}.tot{font-weight:bold;font-size:15px}</style></head><body><h2>${(resName || "QRIVO RESTAURANT").toUpperCase()}</h2><p>Table: <b>${order.tableNumber}</b></p><p>${new Date().toLocaleString()}</p><table>${rows}</table><p class="tot">TOTAL: ₹${order.totalAmount}</p><p>Payment: ${order.paymentMethod || "Cash"}</p><p style="margin-top:12px;font-size:11px">Thank You! Visit Again<br/>Powered by QRIVO</p><script>window.onload=function(){window.print();}</script></body></html>`);
  win.document.close();
};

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
    ctx.strokeStyle = getActiveBrandColor();
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 464, 624);

    // Restaurant Name
    ctx.fillStyle = getActiveBrandColor();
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
    ctx.fillStyle = getActiveBrandColor(); ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("CHILLED", 120, 109);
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
  ctx.fillStyle = getActiveBrandColor();
ctx.textAlign = "center";
  ctx.fillText(shortTag, 120, 206);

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
  const brandColor = (JSON.parse(localStorage.getItem("user") || "{}").themeColor) || getActiveBrandColor();
  const brandLogo = (JSON.parse(localStorage.getItem("user") || "{}").logoUrl) || "";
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
  const todayStr = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState(todayStr);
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
    setOrders(orders.filter(o => selectedDate === "ALL" || (o.createdAt ? new Date(o.createdAt).toISOString().slice(0, 10) : todayStr) === selectedDate).map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  if (!user) {
    return (<div style={{ minHeight: "100vh", backgroundColor: "#060913", backgroundImage: getActiveBrandBg() ? "linear-gradient(rgba(6,9,19,0.78), rgba(6,9,19,0.88)), url(" + getActiveBrandBg() + ")" : "radial-gradient(circle at top right, " + getActiveBrandColor() + "28, transparent 45%), radial-gradient(circle at bottom left, #1e1b4b, #060913 75%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "Arial" }}>
        <div style={{ background: "#1e293b", padding: "40px", borderRadius: "20px", width: "360px", textAlign: "center" }}>
          <h1 style={{ color: getActiveBrandColor() }}><svg width="48" height="48" viewBox="0 0 120 120" fill="none" xmlns="http://w3.org" style={{verticalAlign:"middle",marginRight:"12px",borderRadius:"14px",boxShadow:"0 4px 16px rgba(245,185,66,0.45), 0 0 12px rgba(139,92,246,0.45)"}}><defs><linearGradient id="bgGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#1e1b4b"/><stop offset="50%" stopColor="#090d16"/><stop offset="100%" stopColor="#1e1024"/></linearGradient><linearGradient id="borderNeon" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#6366f1"/><stop offset="50%" stopColor="#a855f7"/><stop offset="100%" stopColor="#f5b942"/></linearGradient><linearGradient id="gold3D" x1="25" y1="20" x2="95" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#fef08a"/><stop offset="45%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#78350f"/></linearGradient></defs><rect x="3" y="3" width="114" height="114" rx="26" fill="url(#bgGrad)" stroke="url(#borderNeon)" strokeWidth="4"/><circle cx="58" cy="60" r="30" stroke="url(#gold3D)" strokeWidth="12"/><path d="M74 76L95 96" stroke="url(#gold3D)" strokeWidth="12" strokeLinecap="round"/><rect x="46" y="48" width="9" height="9" rx="1.5" fill="#fde047"/><rect x="61" y="48" width="9" height="9" rx="1.5" fill="#f59e0b"/><rect x="46" y="63" width="9" height="9" rx="1.5" fill="#f59e0b"/><rect x="57" y="59" width="5" height="5" fill="#fef08a"/><rect x="65" y="66" width="6" height="6" fill="#fde047"/><ellipse cx="60" cy="64" rx="48" ry="15" transform="rotate(-16 60 64)" stroke="#fde047" strokeWidth="2.5" strokeOpacity="0.9"/><path d="M84 31C84 24 98 24 98 31H84Z" fill="#fde047"/><line x1="81" y1="32" x2="101" y2="32" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/><path d="M88 21C88 18 90 17 89 14M94 21C94 18 96 17 95 14" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round"/></svg>QRIVO</h1>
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
            <span onClick={() => setIsRegister(!isRegister)} style={{ color: getActiveBrandColor(), cursor: "pointer" }}>
              {isRegister ? "Already have account? Login" : "New Restaurant? Register"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#060913", backgroundImage: getActiveBrandBg() ? "linear-gradient(rgba(6,9,19,0.78), rgba(6,9,19,0.88)), url(" + getActiveBrandBg() + ")" : "radial-gradient(circle at top right, " + getActiveBrandColor() + "28, transparent 45%), radial-gradient(circle at bottom left, #1e1b4b, #060913 75%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", color: "white", fontFamily: "Arial" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "20px 40px", background: "#1e293b" }}>
        <h2 style={{ color: getActiveBrandColor(), margin: 0 }}>{getActiveBrandLogo() && <img src={getActiveBrandLogo()} alt="" onError={(e) => e.target.style.display="none"} style={{width:"34px",height:"34px",borderRadius:"50%",objectFit:"cover",marginRight:"10px",verticalAlign:"middle",border:"2px solid " + getActiveBrandColor()}} />}<svg width="48" height="48" viewBox="0 0 120 120" fill="none" xmlns="http://w3.org" style={{verticalAlign:"middle",marginRight:"12px",borderRadius:"14px",boxShadow:"0 4px 16px rgba(245,185,66,0.45), 0 0 12px rgba(139,92,246,0.45)"}}><defs><linearGradient id="bgGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#1e1b4b"/><stop offset="50%" stopColor="#090d16"/><stop offset="100%" stopColor="#1e1024"/></linearGradient><linearGradient id="borderNeon" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#6366f1"/><stop offset="50%" stopColor="#a855f7"/><stop offset="100%" stopColor="#f5b942"/></linearGradient><linearGradient id="gold3D" x1="25" y1="20" x2="95" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#fef08a"/><stop offset="45%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#78350f"/></linearGradient></defs><rect x="3" y="3" width="114" height="114" rx="26" fill="url(#bgGrad)" stroke="url(#borderNeon)" strokeWidth="4"/><circle cx="58" cy="60" r="30" stroke="url(#gold3D)" strokeWidth="12"/><path d="M74 76L95 96" stroke="url(#gold3D)" strokeWidth="12" strokeLinecap="round"/><rect x="46" y="48" width="9" height="9" rx="1.5" fill="#fde047"/><rect x="61" y="48" width="9" height="9" rx="1.5" fill="#f59e0b"/><rect x="46" y="63" width="9" height="9" rx="1.5" fill="#f59e0b"/><rect x="57" y="59" width="5" height="5" fill="#fef08a"/><rect x="65" y="66" width="6" height="6" fill="#fde047"/><ellipse cx="60" cy="64" rx="48" ry="15" transform="rotate(-16 60 64)" stroke="#fde047" strokeWidth="2.5" strokeOpacity="0.9"/><path d="M84 31C84 24 98 24 98 31H84Z" fill="#fde047"/><line x1="81" y1="32" x2="101" y2="32" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/><path d="M88 21C88 18 90 17 89 14M94 21C94 18 96 17 95 14" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round"/></svg>QRIVO — {user.restaurantName}</h2>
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
    <h2 style={{ color: getActiveBrandColor(), margin: "5px 0 0 0" }}>{orders.length}</h2>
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
          <button onClick={() => { const u = prompt("Enter Restaurant UPI ID (e.g. name@okaxis):"); if(u) fetch("/api/restaurant/" + (typeof user !== "undefined" ? user.id : restaurant.id) + "/upi", {method:"PUT", headers:{"Content-Type":"application/json"}, body:JSON.stringify({upiId:u})}).then(()=>alert("UPI Payment ID Saved!")); }} style={{background:"#10b981", color:"#000", fontWeight:"bold", padding:"10px 16px", borderRadius:"10px", border:"none", cursor:"pointer"}}>Set UPI Payment</button><button onClick={playOrderBell} style={{background:"#3b82f6",color:"#fff",fontWeight:"bold",padding:"10px 14px",borderRadius:"10px",border:"none",cursor:"pointer"}}>🔔 Test Bell</button><button onClick={openBrandModal} style={{background:"#8b5cf6",color:"#fff",fontWeight:"bold",padding:"10px 14px",borderRadius:"10px",border:"none",cursor:"pointer"}}>🎨 Brand Theme</button>
        </div>

        {tab === "orders" && (
          <div style={box}>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",gap:"8px",marginBottom:"14px"}}><button onClick={() => setSelectedDate(todayStr)} style={{padding:"6px 14px",borderRadius:"8px",border:"1px solid " + getActiveBrandColor(),background:selectedDate === todayStr ? getActiveBrandColor() : "transparent",color:selectedDate === todayStr ? "#000" : "#fff",fontWeight:"bold",cursor:"pointer",fontSize:"12px"}}>📅 Today</button><input type="date" value={selectedDate === "ALL" ? "" : selectedDate} onChange={(e) => e.target.value && setSelectedDate(e.target.value)} style={{padding:"5px 10px",borderRadius:"8px",border:"1px solid " + getActiveBrandColor(),background:"#0f172a",color:"#fff",fontSize:"12px",cursor:"pointer"}} /><button onClick={() => setSelectedDate("ALL")} style={{padding:"6px 14px",borderRadius:"8px",border:"1px solid " + getActiveBrandColor(),background:selectedDate === "ALL" ? getActiveBrandColor() : "transparent",color:selectedDate === "ALL" ? "#000" : "#fff",fontWeight:"bold",cursor:"pointer",fontSize:"12px"}}>📊 All History</button></div><h2 style={{ color: getActiveBrandColor(), marginTop: 0 }}>Live Orders ({selectedDate === "ALL" ? "All Time" : selectedDate === todayStr ? "Today" : selectedDate})</h2>
            {orders.length === 0 ? <p>No orders yet.</p> : (
              <div style={grid}>
                {orders.filter(o => selectedDate === "ALL" || (o.createdAt ? new Date(o.createdAt).toISOString().slice(0, 10) : todayStr) === selectedDate).map((o) => (
                  <div key={o.id} style={card}>
                    <strong style={{ color: getActiveBrandColor() }}>{o.tableNumber}</strong> — <span>{o.status}</span>
                    <div style={{ margin: "10px 0" }}>{o.items.map((i, idx) => <div key={idx}>{i.itemName} × {i.qty}</div>)}</div>
                    <p style={{ color: "#4ade80", fontWeight: "bold" }}>Total: ₹{o.totalAmount}</p><div style={{marginTop:"8px"}}><button onClick={() => printThermalBill(o, user?.restaurantName)} style={{background:"#334155",color:getActiveBrandColor(),border:"1px solid #f5b942",fontWeight:"bold",padding:"6px 12px",borderRadius:"8px",cursor:"pointer",fontSize:"12px"}}>Print Bill</button><button onClick={() => sendWhatsAppBill(o, user?.restaurantName)} style={{marginLeft:"8px",background:"#22c55e",color:"#000",fontWeight:"bold",padding:"6px 12px",borderRadius:"8px",border:"none",cursor:"pointer",fontSize:"12px"}}>WhatsApp Bill</button></div>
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
            <h2 style={{ color: getActiveBrandColor(), marginTop: 0 }}>Add Dish</h2>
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
                  <small style={{ color: getActiveBrandColor() }}>{m.category}</small>
                  <h3><div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"8px",margin:"6px 0"}}><img src={getFoodImg(m.itemName)} alt={m.itemName} style={{width:"76px",height:"76px",borderRadius:"14px",objectFit:"cover",border:"2px solid #f5b942"}} /><span>{m.itemName}</span></div></h3>
                  <p>₹{m.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "tables" && (
          <div style={box}>
            <h2 style={{ color: getActiveBrandColor(), marginTop: 0 }}>Table QR Codes</h2>
            <form onSubmit={addTable} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <input placeholder="Table Number (e.g. Table 01)" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} style={inp} required />
              <button type="submit" style={btn}>Generate QR</button>
            </form>
            <div style={grid}>
              {tableList.map((t) => {
                const liveLink = window.location.origin + "/?restaurant=" + user.id + "&table=" + encodeURIComponent(t.tableNumber);
                return (
                  <div key={t.id} style={{ ...card, textAlign: "center" }}>
                    <h3 style={{ color: getActiveBrandColor() }}>{t.tableNumber}</h3>
                    <div style={{ background: "white", padding: "10px", borderRadius: "10px", display: "inline-block" }}>
                      <QRCodeCanvas value={liveLink} size={120} />
                    </div>
                    <div style={{ marginTop: "10px" }}>
                      <a href={liveLink} target="_blank" rel="noreferrer" style={{ color: getActiveBrandColor(), fontSize: "13px" }}>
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
    ctx.strokeStyle = getActiveBrandColor(); ctx.lineWidth = 10; ctx.strokeRect(18, 18, 464, 624);
    ctx.fillStyle = getActiveBrandColor(); ctx.font = "bold 32px sans-serif"; ctx.textAlign = "center";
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

const inp = { padding: "12px", borderRadius: "8px", border: "1.5px solid rgba(245, 185, 66, 0.55)", boxShadow: "0 12px 35px rgba(0, 0, 0, 0.65)", backgroundColor: "#060913", backgroundImage: getActiveBrandBg() ? "linear-gradient(rgba(6,9,19,0.78), rgba(6,9,19,0.88)), url(" + getActiveBrandBg() + ")" : "radial-gradient(circle at top right, " + getActiveBrandColor() + "28, transparent 45%), radial-gradient(circle at bottom left, #1e1b4b, #060913 75%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", color: "white", flex: 1 };const btn = { padding: "10px 18px", borderRadius: "8px", border: "none", background: getActiveBrandColor(), color: "#0f172a", fontWeight: "bold", cursor: "pointer" };
const tabBtn = { padding: "10px 18px", borderRadius: "8px", border: "1.5px solid rgba(245, 185, 66, 0.55)", boxShadow: "0 12px 35px rgba(0, 0, 0, 0.65)", background: "#1e293b", color: "white", cursor: "pointer" };
const box = { background: "#1e293b", padding: "25px", borderRadius: "16px" };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "15px" };
const card = { backgroundColor: "#060913", backgroundImage: getActiveBrandBg() ? "linear-gradient(rgba(6,9,19,0.78), rgba(6,9,19,0.88)), url(" + getActiveBrandBg() + ")" : "radial-gradient(circle at top right, " + getActiveBrandColor() + "28, transparent 45%), radial-gradient(circle at bottom left, #1e1b4b, #060913 75%)", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", padding: "18px", borderRadius: "12px", border: "1.5px solid rgba(245, 185, 66, 0.55)", boxShadow: "0 12px 35px rgba(0, 0, 0, 0.65)" };