const express = require("express");
const router = express.Router();
const countAreaController = require("../controllers/CountAreaController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", countAreaController.getAllCounts );
// Upload Home Image
router.post("/create",authMiddleware, countAreaController.createCount);

// Update Home Image
router.put("/:id",authMiddleware, countAreaController.updateCount);

router.delete("/:id", authMiddleware, countAreaController.deleteCount);

module.exports = router;
