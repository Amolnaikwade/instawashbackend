const express = require("express");
const router = express.Router();
const db = require("../database");

/* ========= GET ALL SETTINGS ========= */
router.get("/", (req, res) => {
  db.all(
    "SELECT key, value FROM settings",
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);

      const settings = {};
      rows.forEach(r => {
        settings[r.key] = r.value;
      });

      res.json(settings);
    }
  );
});

/* ========= PHONE ========= */
router.put("/phone", (req, res) => {
  const { phone } = req.body;
  db.run(
    "UPDATE settings SET value=? WHERE key='phone'",
    [phone],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Phone updated" });
    }
  );
});

/* ========= ADDRESS ========= */
router.put("/address", (req, res) => {
  const { address } = req.body;
  db.run(
    "UPDATE settings SET value=? WHERE key='address'",
    [address],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Address updated" });
    }
  );
});

module.exports = router;
