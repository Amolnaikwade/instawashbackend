const express = require("express");
const router = express.Router();
const db = require("../database");

// GET all services
router.get("/", (req, res) => {
  db.all("SELECT * FROM services", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// PUT update prices by type ("dryclean" or "wash")
router.put("/:type", (req, res) => {
  const { type } = req.params;
  const updates = req.body; // { "Dry Cleaning": 99, ... }

  const keys = Object.keys(updates);
  let count = 0;

  keys.forEach((name) => {
    db.run(
      "UPDATE services SET price = ? WHERE name = ? AND type = ?",
      [updates[name], name, type],
      function (err) {
        if (err) console.error(err);
        count++;
        if (count === keys.length) res.json({ message: "Prices updated" });
      }
    );
  });

  if (keys.length === 0) res.status(400).json({ message: "No updates provided" });
});

module.exports = router;
