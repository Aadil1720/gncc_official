const mongoose = require("mongoose");

const awardSchema = new mongoose.Schema({
  image: { type: String, required: true },
  title: { type: String, required: true },
  year: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Award", awardSchema);
