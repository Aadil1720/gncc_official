const fs = require("fs");
const path = require("path");
const Coach= require("../models/Coach");

// Upload Home Image
exports.createCoach = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const { name, designation,bio} = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;

        // Save to MongoDB
        const coach= new HomeImage({ image: imageUrl, name, designation,bio});
        await coach.save();

        res.status(201).json({ message: "Coach created successfully", Coach });
    } catch (error) {
        res.status(500).json({ message: "Error uploading image", error: error.message });
    }
};

// Get All Home Images
exports.getAllCoaches = async (req, res) => {
    try {
        const coaches = await Coach.find();
        res.json(coaches);
    } catch (error) {
        res.status(500).json({ message: "Error fetching coaches", error: error.message });
    }
};

// Update Home Image
exports.updateCoach= async (req, res) => {
    try {
        const { id } = req.params;
        const existingCoach = await Coach.findById(id);

        if (!existingCoach) {
            return res.status(404).json({ message: "Coach not found" });
        }

        const {name, designation,bio} = req.body;

        if (req.file) {
            // Delete old image file
            const oldImagePath = path.join(__dirname, "..", existingCoach.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }

            // Update with new image
            existingCoach.image = `/uploads/${req.file.filename}`;
        }

        existingCoach.name = name || existingCoach.name;
        existingCoach.bio= bio || existingCoach.bio;
        existingCoach.designation= designation || existingCoach.designation;
        await existingCoach.save();

        res.json({ message: "Image updated successfully", Coach: existingCoach});
    } catch (error) {
        res.status(500).json({ message: "Error updating coach", error: error.message });
    }
};

// Delete Home Image
exports.deleteCoach = async (req, res) => {
    try {
        const { id } = req.params;
        const coach = await Coach.findByIdAndDelete(id);

        if (!coach) return res.status(404).json({ message: "Coach not found" });

        // Delete image file
        const imagePath = path.join(__dirname, "..", coach.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        res.json({ message: "Coach deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting coach", error: error.message });
    }
};
