const mongoose = require("mongoose");

const UndanganSchema = new mongoose.Schema({
  name: { type: String, required: true },
  text: { type: String, required: true },
  createAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Undangan", UndanganSchema);
