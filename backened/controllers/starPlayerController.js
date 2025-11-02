const fs = require("fs");
const path = require("path");
const StarPlayer = require("../models/StarPlayer");

// Upload Home Image
exports.createStarPlayer = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        const { name, state,zone} = req.body;
        const imageUrl = `/uploads/${req.file.filename}`;

        // Save to MongoDB
        const starPlayer= new StarPlayer({ image: imageUrl, name,state,zone});
        await starPlayer.save();

        res.status(201).json({ message: "Player created successfully", StarPlayer:starPlayer });
    } catch (error) {
        res.status(500).json({ message: "Error creating player", error: error.message });
    }
};

// Get All Home Images
exports.getAllStarPlayers = async (req, res) => {
    try {
        const starPlayers = await StarPlayer.find();
        res.json(starPlayers);
    } catch (error) {
        res.status(500).json({ message: "Error fetching players", error: error.message });
    }
};

// Update Home Image
exports.updateStarPlayer= async (req, res) => {
    try {
        const { id } = req.params;
        const existingPlayer = await StarPlayer.findById(id);

        if (!existingPlayer) {
            return res.status(404).json({ message: "Player not found" });
        }
        const {name, state,zone} = req.body;

        if (req.file) {
            // Delete old image file
            const oldImagePath = path.join(__dirname, "..", existingPlayer.image);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }

            // Update with new image
            existingPlayer.image = `/uploads/${req.file.filename}`;
        }

        existingPlayer.name = name || existingPlayer.name;
        existingPlayer.state=state || existingPlayer.state;
        existingPlayer.zone= zone || existingPlayer.zone;
        await existingPlayer.save();

        res.json({ message: "Player updated successfully", Coach: existingCoach});
    } catch (error) {
        res.status(500).json({ message: "Error updating player", error: error.message });
    }
};

// Delete Home Image
exports.deleteStarPlayer = async (req, res) => {
    try {
        const { id } = req.params;
        const player= await StarPlayer.findByIdAndDelete(id);

        if (!player) return res.status(404).json({ message: "Coach not found" });

        // Delete image file
        const imagePath = path.join(__dirname, "..", player.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        res.json({ message: "Player deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting image", error: error.message });
    }
};
