const express = require("express");
const router = express.Router();
const awardController = require("../controllers/awardController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", awardController.getAllAwards );
// Upload Home Image
router.post("/create", upload.single("image"),authMiddleware, awardController.createAward);

// Update Home Image
router.put("/:id", upload.single("image"),authMiddleware, awardController.updateAward);

router.delete("/:id", authMiddleware, awardController.deleteAward);

module.exports = router;