const Claim = require("../models/Claim");


// Create claim
const createClaim = async (req, res) => {
  try {
    const claim = new Claim({
      ...req.body,
      createdBy: req.user._id
    });

    const savedClaim = await claim.save();

    res.status(201).json(savedClaim);

  } catch (error) {
    res.status(400).json({
      message: "Failed to create claim",
      error: error.message
    });
  }
};


// Get all claims
const getClaims = async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate("petReport")
      .populate("createdBy", "name email role");

    res.status(200).json(claims);

  } catch (error) {
    res.status(500).json({
      message: "Failed to get claims",
      error: error.message
    });
  }
};


// Get claim by ID
const getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate("petReport")
      .populate("createdBy", "name email role");

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    res.status(200).json(claim);

  } catch (error) {
    res.status(400).json({
      message: "Invalid claim ID",
      error: error.message
    });
  }
};


// Update claim
const updateClaim = async (req, res) => {
  try {

    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    if (claim.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can only update your own claim"
      });
    }

    delete req.body.createdBy;

    const updatedClaim = await Claim.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )
      .populate("petReport")
      .populate("createdBy", "name email role");

    res.status(200).json(updatedClaim);

  } catch (error) {
    res.status(400).json({
      message: "Failed to update claim",
      error: error.message
    });
  }
};


// Delete claim
const deleteClaim = async (req, res) => {
  try {

    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    if (claim.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You can only delete your own claim"
      });
    }

    await Claim.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Claim deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to delete claim",
      error: error.message
    });
  }
};

const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({
      createdBy: req.user._id
    })
      .populate("petReport")
      .populate("createdBy", "name email");

    res.status(200).json(claims);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get your claims",
      error: error.message
    });
  }
};


module.exports = {
  createClaim,
  getClaims,
  getClaimById,
  updateClaim,
  deleteClaim,
  getMyClaims
};