const express = require("express");
const router = express.Router();
const starPlayerController = require("../controllers/starPlayerController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", starPlayerController.getAllStarPlayers);
// Upload Home Image
router.post("/create", upload.single("image"),authMiddleware, starPlayerController.createStarPlayer);

// Update Home Image
router.put("/:id", upload.single("image"),authMiddleware, starPlayerController.updateStarPlayer);

router.delete("/:id", authMiddleware, starPlayerController.deleteStarPlayer);

module.exports = router;