const express = require("express");
const router = express.Router();
const db = require("../database");
const fs = require("fs");      
const multer = require("multer");
const path = require("path");

/* ========= GET ALL IMAGES ========= */
router.get("/", (req, res) => {
  db.all("SELECT * FROM gallery ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

/* ========= DELETE IMAGE ========= */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT image FROM gallery WHERE id=?", [id], (err, row) => {
    if (err) return res.status(500).json(err);
    if (!row) return res.status(404).json({ message: "Image not found" });

    const imagePath = path.join(__dirname, "..", "uploads", row.image);

    try {
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      } else {
        console.log("File not found:", imagePath);
      }

      db.run("DELETE FROM gallery WHERE id=?", [id], err => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Image deleted successfully" });
      });

    } catch (error) {
      console.error("File delete error:", error);
      res.status(500).json({ message: "Failed to delete image file" });
    }
  
  });
});
/* ===== MULTER CONFIG ===== */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/* ===== GET GALLERY ===== */


/* ===== UPLOAD IMAGE (ADMIN) ===== */
router.post("/", upload.single("image"), (req, res) => {
  const image = req.file.filename;

  db.run(
    "INSERT INTO gallery (image) VALUES (?)",
    [image],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Image uploaded" });
    }
  );
});

module.exports = router;
