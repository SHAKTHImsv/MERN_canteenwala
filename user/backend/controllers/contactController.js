const cm = require("../models/ContactModel");

exports.addContact = async (req, res) => {
  const data = req.body;
  const sv = new cm(data);
  const save = await sv.save();
  res.status(201).json(save);
};

exports.viewContact = async (req, res) => {
  const view = await cm.find();
  res.status(200).json(view);
};

exports.deleteContact = async (req, res) => {
  const del = await cm.findByIdAndDelete(req.params.id);
  res.status(200).json(del);
};
