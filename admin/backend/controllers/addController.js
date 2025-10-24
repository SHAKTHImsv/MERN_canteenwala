const itemModel = require('../models/ItemModel');

exports.addItem = async (req, res) => {
  const data = req.body;
  const value = new itemModel(data);
  const save = await value.save();
  res.status(201).json(save);
};

exports.viewItems = async (req, res) => {
  const items = await itemModel.find();
  res.status(200).json(items);
};

exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedItem = await itemModel.findByIdAndDelete(id); // simpler
    if (!deletedItem) return res.status(404).json({ message: "Item not found" });

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (err) {
    console.error("Error deleting item:", err); // log the real error
    res.status(500).json({ message: err.message });
  }
};
