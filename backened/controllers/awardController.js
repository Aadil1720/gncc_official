const fs = require("fs");
const path = require("path");
const Award = require("../models/Award");

// Upload Home Image
exports.createAward = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const { title, year } = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;

        // Save to MongoDB
        const award = new Award({ image: imageUrl, title,year });
        await award.save();

        res.status(201).json({ message: "Award uploaded successfully", homeImage });
    } catch (error) {
        res.status(500).json({ message: "Error creating the award.", error: error.message });
    }
};

// Get All Home Images
exports.getAllAwards = async (req, res) => {
    try {
        const awards= await Award.find();
        res.json(awards);
    } catch (error) {
        res.status(500).json({ message: "Error fetching awards", error: error.message });
    }
};

// Update Home Image
exports.updateAward = async (req, res) => {
    try {
        const { id } = req.params;
        const existingAward= await Award.findById(id);

        if (!existingAward) {
            return res.status(404).json({ message: "Award not found" });
        }

        const { title, year } = req.body;

        if (req.file) {
            // Delete old image file
            const oldImagePath = path.join(__dirname, "..", existingImage.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }

            // Update with new image
            existingAward.image = `/uploads/${req.file.filename}`;
        }

        existingAward.title = title || existingAward.title;
        existingAward.year = year || existingAward.year;
        await existingImage.save();

        res.json({ message: "Award updated successfully", Award: existingAward });
    } catch (error) {
        res.status(500).json({ message: "Error updating image", error: error.message });
    }
};

// Delete Home Image
exports.deleteAward = async (req, res) => {
    try {
        const { id } = req.params;
        const award = await Award.findByIdAndDelete(id);

        if (!award) return res.status(404).json({ message: "Image not found" });

        // Delete image file
        const imagePath = path.join(__dirname, "..", award.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        res.json({ message: "Award deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting image", error: error.message });
    }
};