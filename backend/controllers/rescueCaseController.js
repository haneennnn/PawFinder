const RescueCase = require("../models/RescueCase");


const createRescueCase = async (req, res) => {
  try {
    const rescueCase = new RescueCase({
      ...req.body,
      createdBy: req.user._id
    });

    const savedRescueCase = await rescueCase.save();

    res.status(201).json(savedRescueCase);
  } catch (error) {
    res.status(400).json({
      message: "Failed to create rescue case",
      error: error.message
    });
  }
};

const getRescueCases = async (req, res) => {
  try {
    const rescueCases = await RescueCase.find();

    res.status(200).json(rescueCases);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get rescue cases",
      error: error.message
    });
  }
};

const getRescueCaseById = async (req, res) => {
  try {
    const rescueCase = await RescueCase.findById(req.params.id);

    if (!rescueCase) {
      return res.status(404).json({
        message: "Rescue case not found"
      });
    }

    res.status(200).json(rescueCase);
  } catch (error) {
    res.status(400).json({
      message: "Invalid rescue case ID",
      error: error.message
    });
  }
};

const updateRescueCase = async (req, res) => {
  try {
    const rescueCase = await RescueCase.findById(req.params.id);

    if (!rescueCase) {
      return res.status(404).json({
        message: "Rescue case not found"
      });
    }

    if (
      rescueCase.createdBy.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not allowed to update this rescue case"
      });
    }

    Object.assign(rescueCase, req.body);

    const updatedRescueCase = await rescueCase.save();

    res.status(200).json(updatedRescueCase);
  } catch (error) {
    res.status(400).json({
      message: "Failed to update rescue case",
      error: error.message
    });
  }
};

const deleteRescueCase = async (req, res) => {
  try {
    const rescueCase = await RescueCase.findById(req.params.id);

    if (!rescueCase) {
      return res.status(404).json({
        message: "Rescue case not found"
      });
    }

    if (
      rescueCase.createdBy.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not allowed to delete this rescue case"
      });
    }

    await rescueCase.deleteOne();

    res.status(200).json({
      message: "Rescue case deleted successfully",
      deletedRescueCase: rescueCase
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete rescue case",
      error: error.message
    });
  }
};

module.exports = {
  createRescueCase,
  getRescueCases,
  getRescueCaseById,
  updateRescueCase,
  deleteRescueCase
};