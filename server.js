const express = require("express");
const cors = require("cors");
const path = require("path");

const serviceRoutes = require("./routes/serviceRoutes");
const prepaidRoutes = require("./routes/prepaidRoutes");
const settingsRoutes = require("./routes/settings");
const galleryRoutes = require("./routes/galleryRoutes");

const app = express();

/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json());

/* ===== STATIC FILES ===== */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ===== ROUTES ===== */
app.use("/api/services", serviceRoutes);
app.use("/api/prepaid", prepaidRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/gallery", galleryRoutes);

/* ===== START SERVER ===== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});