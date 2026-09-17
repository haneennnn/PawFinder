const express = require("express");

const {
  createClaim,
  getClaims,
  getClaimById,
  updateClaim,
  deleteClaim,
  getMyClaims
} = require("../controllers/claimController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createClaim);

router.get("/", getClaims);

router.get("/my-claims", protect, getMyClaims);

router.get("/:id", getClaimById);

router.patch("/:id", protect, updateClaim);

router.delete("/:id", protect, deleteClaim);

module.exports = router;