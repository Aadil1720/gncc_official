const fs = require("fs");
const path = require("path");
const Facility = require("../models/facilityController");

// Upload Home Image
exports.createFacility = async (req, res) => {
    try {

        const {  title,description,icon} = req.body;
       
        // Save to MongoDB
        const award = new Facility({ title,description,icon });
        await award.save();

        res.status(201).json({ message: "Facility created successfully", homeImage });
    } catch (error) {
        res.status(500).json({ message: "Error creating the facility.", error: error.message });
    }
};

// Get All Home Images
exports.getAllFacilities = async (req, res) => {
    try {
        const facilities= await Facility.find();
        res.json(facilities);
    } catch (error) {
        res.status(500).json({ message: "Error fetching facilities.", error: error.message });
    }
};

// Update Home Image
exports.updateFacility = async (req, res) => {
    try {
        const { id } = req.params;
        const existingFacility= await Facility.findById(id);

        if (!existingFacility) {
            return res.status(404).json({ message: "Facility not found" });
        }

        const {  title,description,icon } = req.body;

     

        existingFacility.title = title|| existingFacility.title;
        existingFacility.description = description || existingFacility.description;
        existingFacility.icon = icon || existingFacility.icon;
        await existingFacility.save();

        res.json({ message: "Count Area updated successfully", Count: existingFacility });
    } catch (error) {
        res.status(500).json({ message: "Error updating countArea", error: error.message });
    }
};

// Delete Home Image
exports.deleteFacility= async (req, res) => {
    try {
        const { id } = req.params;
        const facility= await Facility.findByIdAndDelete(id);

        if (!facility) return res.status(404).json({ message: "Facility not found" });
        res.json({ message: "Facility deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting Facility", error: error.message });
    }
};