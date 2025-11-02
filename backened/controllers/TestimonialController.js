const fs = require("fs");
const path = require("path");
const Award = require("../models/Testmonial");
const Testimonial = require("../models/Testimonial");

// Upload Home Image
exports.createTestimonial= async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No testimonial created" });
        }

        const { text,role,name } = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;

        // Save to MongoDB
        const testimonial = new Testimonial({ image: imageUrl, text,role,name});
        await testimonial.save();

        res.status(201).json({ message: "Testimonial created successfully",Testimonial:testimonial });
    } catch (error) {
        res.status(500).json({ message: "Error creating testimonial", error: error.message });
    }
};

// Get All Home Images
exports.getAllTestimonials = async (req, res) => {
    try {
        const awards= await Award.find();
        res.json(awards);
    } catch (error) {
        res.status(500).json({ message: "Error fetching testimonials", error: error.message });
    }
};

// Update Home Image
exports.updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const existingAward= await Award.findById(id);

        if (!existingAward) {
            return res.status(404).json({ message: "Testimonial not found" });
        }

        const { text, role,name} = req.body;

        if (req.file) {
            // Delete old image file
            const oldImagePath = path.join(__dirname, "..", existingImage.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }

            // Update with new image
            existingAward.image = `/uploads/${req.file.filename}`;
        }

        existingAward.text = text || existingAward.text;
        existingAward.role = role || existingAward.role;
        existingAward.name = name|| existingAward.name;
        await existingImage.save();

        res.json({ message: "Image updated successfully", Award: existingAward });
    } catch (error) {
        res.status(500).json({ message: "Error updating testimonial", error: error.message });
    }
};

// Delete Home Image
exports.deleteTestimonial= async (req, res) => {
    try {
        const { id } = req.params;
        const award = await Award.findByIdAndDelete(id);

        if (!award) return res.status(404).json({ message: "Testimonial not found" });

        // Delete image file
        const imagePath = path.join(__dirname, "..", award.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        res.json({ message: "Testimonial deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting testimonial", error: error.message });
    }
};