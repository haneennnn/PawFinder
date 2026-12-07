const User = require("../models/User");
const PetReport = require("../models/PetReport");
const FoundPetReport = require("../models/FoundPetReport");
const Claim = require("../models/Claim");
const RescueCase = require("../models/RescueCase");

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalLostPetReports,
      totalFoundPetReports,
      pendingClaims,
      activeRescueCases
    ] = await Promise.all([
      User.countDocuments(),
      PetReport.countDocuments({ status: "lost" }),
      FoundPetReport.countDocuments({ status: "found" }),
      Claim.countDocuments({ status: "pending" }),
      RescueCase.countDocuments({
        rescueStatus: { $in: ["reported", "in-progress"] }
      })
    ]);

    res.status(200).json({
      totalUsers,
      totalLostPetReports,
      totalFoundPetReports,
      pendingClaims,
      activeRescueCases
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to load dashboard statistics",
      error: error.message
    });
  }
};

module.exports = { getDashboardStats };