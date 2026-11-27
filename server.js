l
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "FABIAN AI",
    status: "Backend online 🚀",
    engine: "Not connected yet"
  });
});

app.post("/api/generate", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      error: "Please enter a video prompt."
    });
  }

  res.status(501).json({
    status: "Engine not connected",
    message: "Video generation API will be connected next."
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`FABIAN AI running on port ${PORT}`);
});
