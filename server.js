
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Vérification du serveur
app.get("/api/status", (req, res) => {
  res.json({
    name: "FABIAN AI",
    status: "Backend online",
    engine: "Not connected yet",
    videoGeneration: false
  });
});

// API de génération vidéo
app.post("/api/generate", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      success: false,
      message: "Please enter a video prompt."
    });
  }

  return res.status(501).json({
    success: false,
    message: "Video engine is not connected yet."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("FABIAN AI server running on port " + PORT);
});


