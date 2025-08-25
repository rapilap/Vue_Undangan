const Undangan = require("../models/Undangan");

const getUndangan = async (req, res) => {
  const message = await Undangan.find();
  res.json(message);
};

const addUndangan = async (req, res) => {
  const { name, text } = req.body;
  const newUndangan = new Undangan({ name, text });
  await newUndangan.save();
  res.json(newUndangan);
};

const deleteUndangan = async (req, res) => {
  const { id } = req.params;
  await Undangan.findByIdAndDelete(id);
  res.json({ message: "Undangan dihapus" });
};

module.exports = { getUndangan, addUndangan, deleteUndangan };
