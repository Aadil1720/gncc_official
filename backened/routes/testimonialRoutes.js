const express = require("express");
const router = express.Router();
const testimonialController = require("../controllers/TestimonialController");
const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware"); // Ensure correct middleware


router.get("/all", testimonialController.getAllTestimonials);
// Upload Home Image
router.post("/create", upload.single("image"),authMiddleware, testimonialController.createTestimonial);

// Update Home Image
router.put("/:id", upload.single("image"),authMiddleware, testimonialController.updateTestimonial);

router.delete("/:id", authMiddleware, testimonialController.deleteTestimonial);

module.exports = router;