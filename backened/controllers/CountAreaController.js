const fs = require("fs");
const path = require("path");
const Count = require("../models/CountArea");

// Upload Home Image
exports.createCount= async (req, res) => {
    try {

        const {  players,awards,matches,staff } = req.body;
       
        // Save to MongoDB
        const award = new Count({ players,awards,matches,staff });
        await award.save();

        res.status(201).json({ message: "CountArea created successfully", homeImage });
    } catch (error) {
        res.status(500).json({ message: "Error creating the countArea.", error: error.message });
    }
};

// Get All Home Images
exports.getAllCounts = async (req, res) => {
    try {
        const counts= await Count.find();
        res.json(counts);
    } catch (error) {
        res.status(500).json({ message: "Error fetching awards", error: error.message });
    }
};

// Update Home Image
exports.updateCount= async (req, res) => {
    try {
        const { id } = req.params;
        const existingCount= await Count.findById(id);

        if (!existingCount) {
            return res.status(404).json({ message: "Award not found" });
        }

        const { players,awards,matches,staff } = req.body;

     

        existingCount.players = players|| existingCount.players;
        existingCount.awards = awards || existingAward.awards;
        existingCount.matches = matches || existingAward.matches;
        existingCount.staff = staff|| existingAward.staff;
        await existingCount.save();

        res.json({ message: "Count Area updated successfully", Count: existingCount });
    } catch (error) {
        res.status(500).json({ message: "Error updating countArea", error: error.message });
    }
};

// Delete Home Image
exports.deleteCount = async (req, res) => {
    try {
        const { id } = req.params;
        const count= await Count.findByIdAndDelete(id);

        if (!count) return res.status(404).json({ message: "CountArea not found" });
        res.json({ message: "CountArea deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting countArea", error: error.message });
    }
};