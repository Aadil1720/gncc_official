const express = require("express");
const router = express.Router();
const coachController = require("../controllers/coachController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", coachController.getAllCoaches );
// Upload Home Image
router.post("/create", upload.single("image"),authMiddleware, coachController.createCoach);

// Update Home Image
router.put("/:id", upload.single("image"),authMiddleware, coachController.updateCoach);

router.delete("/:id", authMiddleware, coachController.deleteCoach);

module.exports = router;