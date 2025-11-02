const mongoose = require("mongoose");

const homeImageSchema = new mongoose.Schema({
  image: String,
  heading: String,
  description: String,
}, { timestamps: true });

module.exports = mongoose.model("HomeImage", homeImageSchema);
