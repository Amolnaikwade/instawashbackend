const express = require("express");
const router = express.Router();
const db = require("../database");

// GET all prepaid plans
router.get("/", (req, res) => {
  db.all("SELECT * FROM prepaid_plans", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// UPDATE prepaid plan
router.put("/:id", (req, res) => {
  const { regular, bachelor, couple, family, jumbo } = req.body;

  db.run(
    `UPDATE prepaid_plans
     SET regular=?, bachelor=?, couple=?, family=?, jumbo=?
     WHERE id=?`,
    [regular, bachelor, couple, family, jumbo, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

module.exports = router;
