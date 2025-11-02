const express = require("express");
const router = express.Router();
const homeImageController = require("../controllers/homeImageController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", homeImageController.getAllHomeImages );
// Upload Home Image
router.post("/create", upload.single("image"),authMiddleware, homeImageController.uploadHomeImage);

// Update Home Image
router.put("/:id", upload.single("image"),authMiddleware, homeImageController.updateHomeImage);

router.delete("/:id", authMiddleware, homeImageController.deleteHomeImage);

module.exports = router;
