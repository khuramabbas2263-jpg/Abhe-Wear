require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const port = Number(process.env.PORT || 3000);
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const drafts = [];
const integrations = [
  "Shopify", "Instagram", "Facebook Pages", "TikTok",
  "YouTube", "WhatsApp Business", "Google Search Console", "Google Analytics"
];

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "ABHE WEAR AI Growth Assistant" });
});

app.get("/api/integrations", (_req, res) => {
  res.json(integrations.map(name => ({ name, connected: false, status: "Not configured" })));
});

app.get("/api/drafts", (_req, res) => res.json(drafts));

app.post("/api/drafts", (req, res) => {
  const { platform, content, scheduledAt } = req.body || {};
  if (!platform || !content || typeof content !== "string") {
    return res.status(400).json({ error: "platform and content are required" });
  }
  const draft = {
    id: Date.now().toString(36),
    platform: String(platform).slice(0, 60),
    content: content.slice(0, 10000),
    scheduledAt: scheduledAt || null,
    status: "pending_approval",
    createdAt: new Date().toISOString()
  };
  drafts.unshift(draft);
  res.status(201).json(draft);
});

app.post("/api/drafts/:id/approve", (req, res) => {
  const draft = drafts.find(item => item.id === req.params.id);
  if (!draft) return res.status(404).json({ error: "Draft not found" });
  draft.status = "approved";
  draft.approvedAt = new Date().toISOString();
  res.json(draft);
});

app.post("/api/drafts/:id/reject", (req, res) => {
  const draft = drafts.find(item => item.id === req.params.id);
  if (!draft) return res.status(404).json({ error: "Draft not found" });
  draft.status = "rejected";
  res.json(draft);
});

// No external publishing route is exposed in this starter.
// Publishing must be implemented per platform after OAuth setup and must
// require approved status, a valid connection, and a server-side token.

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(port, () => console.log(`ABHE WEAR assistant running on port ${port}`));
