const mongoose = require("mongoose");

const starPlayerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  state: { type: String, required: true },
  zone: { type: String, required: true },
  image: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("StarPlayer", starPlayerSchema);
