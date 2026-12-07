
const express = require("express");
const router = express.Router();

const {
  getProfile,
  getAllUsers,
  updateUserRole
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

router.get("/profile", protect, getProfile);

router.get(
  "/",
  protect,
  allowRoles("admin"),
  getAllUsers
);

router.patch(
  "/:id/role",
  protect,
  allowRoles("admin"),
  updateUserRole
);

module.exports = router;
