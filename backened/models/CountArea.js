const mongoose = require("mongoose");

const countAreaSchema = new mongoose.Schema({
  players: { type: Number, required: true },
  matches: { type: Number, required: true },
  awards: { type: Number, required: true },
  staff: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("CountArea", countAreaSchema);
