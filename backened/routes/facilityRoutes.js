const express = require("express");
const router = express.Router();
const facilityController = require("../controllers/facilityController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", facilityController.getAllFacilities );
// Upload Home Image
router.post("/create",authMiddleware, facilityController.createFacility);

// Update Home Image
router.put("/:id",authMiddleware, facilityController.updateFacility);

router.delete("/:id", authMiddleware, facilityController.deleteFacility);

module.exports = router;