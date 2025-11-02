const fs = require("fs");
const path = require("path");
const HomeImage = require("../models/HomeImage");

// Upload Home Image
exports.uploadHomeImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const { heading, description } = req.body;
        const imageUrl = `/uploads/homeImages/${req.file.filename}`;

        // Save to MongoDB
        const homeImage = new HomeImage({ image: imageUrl, heading, description });
        await homeImage.save();

        res.status(201).json({ message: "Image uploaded successfully", homeImage });
    } catch (error) {
        res.status(500).json({ message: "Error uploading image", error: error.message });
    }
};

// Get All Home Images
exports.getAllHomeImages = async (req, res) => {
    try {
        const images = await HomeImage.find();
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: "Error fetching images", error: error.message });
    }
};

// Update Home Image
exports.updateHomeImage = async (req, res) => {
    try {
        const { id } = req.params;
        const existingImage = await HomeImage.findById(id);

        if (!existingImage) {
            return res.status(404).json({ message: "Image not found" });
        }

        const { heading, description } = req.body;

        if (req.file) {
            // Delete old image file
            const oldImagePath = path.join(__dirname, "..", existingImage.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }

            // Update with new image
            existingImage.image = `/uploads/homeImages/${req.file.filename}`;
        }

        existingImage.heading = heading || existingImage.heading;
        existingImage.description = description || existingImage.description;
        await existingImage.save();

        res.json({ message: "Image updated successfully", homeImage: existingImage });
    } catch (error) {
        res.status(500).json({ message: "Error updating image", error: error.message });
    }
};

// Delete Home Image
exports.deleteHomeImage = async (req, res) => {
    try {
        const { id } = req.params;
        const image = await HomeImage.findByIdAndDelete(id);

        if (!image) return res.status(404).json({ message: "Image not found" });

        // Delete image file
        const imagePath = path.join(__dirname, "..", image.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        res.json({ message: "Image deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting image", error: error.message });
    }
};
