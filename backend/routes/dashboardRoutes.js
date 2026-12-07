const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const {
  getDashboardStats
} = require("../controllers/dashboardController");

router.get(
  "/stats",
  protect,
  allowRoles("admin"),
  getDashboardStats
);

module.exports = router;