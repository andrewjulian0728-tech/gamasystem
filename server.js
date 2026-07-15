/* ============================================================
   Gama Reptile — Server Sinkron (LAN + Hosting Online)
   ------------------------------------------------------------
   Membagi data (customer, leads, pengiriman, marketplace, cashflow, akun)
   antar perangkat. Bisa dijalankan:

   • LOKAL / 1 WiFi:   node server.js   → buka http://<IP>:3000/
   • ONLINE / HOSTING: deploy folder ini ke host Node yang JALAN TERUS
     (Render / Railway / Fly.io / Replit / VPS). Host akan menjalankan
     "npm start" (= node server.js) dan memberi PORT + domain, mis.
     https://gama-xxxx.onrender.com/ — SEMUA akun yang membuka domain
     yang SAMA akan otomatis tersambung (customer/pengiriman/akun/dll).

   PENTING agar akun saling terhubung saat online:
     1) Harus di host yang MENJALANKAN Node (server.js), BUKAN static
        hosting (GitHub Pages / Netlify-static / Vercel-static) — kalau
        static, /api tidak jalan → tiap akun jadi sendiri-sendiri.
     2) Harus 1 INSTANCE yang jalan terus (bukan serverless yang mati-hidup).
     3) Simpan data di lokasi permanen: set env DATA_DIR ke persistent
        volume/disk (Render Disk, Railway Volume, Fly Volume) agar data &
        akun tidak hilang saat redeploy/restart.

   Tanpa dependency luar (Node bawaan saja).
   ============================================================ */
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const ROOT = __dirname;
const HTML = path.join(ROOT, "Gama Reptile System.html");

// Lokasi file data — arahkan ke persistent volume saat hosting lewat env DATA_DIR / DATA_FILE.
const DB_FILE = process.env.DATA_FILE || path.join(process.env.DATA_DIR || ROOT, "gama-data.json");

let db = { rev: 0, state: null, auth: null };
const presence = {}; // { username(lowercase): lastSeen } — untuk status online/offline
try { if (fs.existsSync(DB_FILE)) db = JSON.parse(fs.readFileSync(DB_FILE, "utf8")); }
catch (e) { console.error("Peringatan: gagal baca data:", e.message); }

let saveTimer = null, dirty = false;
function writeNow() {
  dirty = false;
  try {
    const tmp = DB_FILE + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DB_FILE); // tulis atomik: hindari file rusak bila server mati mendadak
  } catch (e) { console.error("Gagal simpan data:", e.message); }
}
function persist() { dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(writeNow, 300); }

function send(res, code, body, type) {
  res.writeHead(code, {
    "Content-Type": type || "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split("?")[0]);
  if (req.method === "OPTIONS") return send(res, 204, "");

  // health check untuk platform hosting
  if (u === "/healthz" || u === "/api/health") return send(res, 200, JSON.stringify({ ok: true, rev: db.rev }));

  if (u === "/api/state" && req.method === "GET") {
    return send(res, 200, JSON.stringify({ rev: db.rev, state: db.state, auth: db.auth }));
  }
  if (u === "/api/presence" && req.method === "GET") {
    const now = Date.now(), ages = {};
    for (const k in presence) ages[k] = now - presence[k]; // umur dihitung di server (bebas beda jam HP)
    return send(res, 200, JSON.stringify(ages));
  }
  if (u === "/api/presence" && req.method === "POST") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 1e6) req.destroy(); });
    req.on("end", () => { try { const j = JSON.parse(body || "{}"); if (j.u) presence[String(j.u).toLowerCase()] = Date.now(); } catch (e) {} send(res, 200, JSON.stringify({ ok: true })); });
    return;
  }
  if (u === "/api/state" && req.method === "POST") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 60e6) req.destroy(); });
    req.on("end", () => {
      try {
        const j = JSON.parse(body || "{}");
        if (j.state && typeof j.state === "object") db.state = j.state;
        if (j.auth && typeof j.auth === "object") db.auth = j.auth;
        db.rev = (db.rev || 0) + 1;
        persist();
        send(res, 200, JSON.stringify({ rev: db.rev }));
      } catch (e) { send(res, 400, JSON.stringify({ error: e.message })); }
    });
    return;
  }

  // Sajikan aplikasi untuk semua GET selain /api (SPA — self-contained, tanpa aset lain)
  if (req.method === "GET" && u.indexOf("/api/") !== 0) {
    return fs.readFile(HTML, (err, data) =>
      err ? send(res, 500, "File 'Gama Reptile System.html' tidak ditemukan di folder server.", "text/plain; charset=utf-8")
          : send(res, 200, data, "text/html; charset=utf-8"));
  }
  send(res, 404, "Not found", "text/plain; charset=utf-8");
});

server.listen(PORT, HOST, () => {
  console.log("========================================================");
  console.log("  Gama Reptile — Server Sinkron berjalan (port " + PORT + ")");
  console.log("========================================================");
  const ips = [];
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach(k => (nets[k] || []).forEach(n => { if (n.family === "IPv4" && !n.internal) ips.push(n.address); }));
  console.log("Lokal / 1 WiFi:");
  console.log("  • Perangkat ini : http://localhost:" + PORT + "/");
  ips.forEach(ip => console.log("  • HP / laptop   : http://" + ip + ":" + PORT + "/"));
  console.log("Online (hosting): buka domain dari host-mu (mis. https://namamu.onrender.com/)");
  console.log("Data            : " + DB_FILE + (process.env.DATA_DIR || process.env.DATA_FILE ? "" : "  (set DATA_DIR ke persistent volume saat hosting)"));
  console.log("Berhenti        : Ctrl + C");
  console.log("========================================================");
});

// Simpan data saat server dimatikan / redeploy (host kirim SIGTERM) agar data & akun tidak hilang.
function shutdown() { try { if (dirty) writeNow(); } catch (e) {} process.exit(0); }
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
