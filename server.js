const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "data.json");
const RESOURCES = ["students", "projects", "mentors", "opportunities", "achievements", "notes", "practice"];

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch {
    return Object.fromEntries(RESOURCES.map((key) => [key, []]));
  }
}
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}
let data = loadData();

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "SkillConnect API" }));

app.get("/api", (_req, res) => {
  res.json({ name: "SkillConnect API", resources: RESOURCES });
});

app.get("/api/:resource", (req, res) => {
  const { resource } = req.params;
  if (!RESOURCES.includes(resource)) return res.status(404).json({ error: "Unknown resource" });
  res.json(data[resource]);
});

app.post("/api/:resource", (req, res) => {
  const { resource } = req.params;
  if (!RESOURCES.includes(resource)) return res.status(404).json({ error: "Unknown resource" });
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ error: "Send a JSON object" });
  }
  const record = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...req.body
  };
  data[resource].unshift(record);
  saveData(data);
  res.status(201).json(record);
});

app.delete("/api/:resource/:id", (req, res) => {
  const { resource, id } = req.params;
  if (!RESOURCES.includes(resource)) return res.status(404).json({ error: "Unknown resource" });
  const before = data[resource].length;
  data[resource] = data[resource].filter((item) => item.id !== id);
  if (data[resource].length === before) return res.status(404).json({ error: "Record not found" });
  saveData(data);
  res.json({ message: "Deleted successfully" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => console.log(`SkillConnect API running at http://localhost:${PORT}`));
