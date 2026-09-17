const express = require("express");

const {
  createRescueCase,
  getRescueCases,
  getRescueCaseById,
  updateRescueCase,
  deleteRescueCase
} = require("../controllers/rescueCaseController");

const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  allowRoles("rescueOrganization"),
  createRescueCase
);

router.get("/", getRescueCases);
router.get("/:id", getRescueCaseById);

router.patch("/:id", protect, updateRescueCase);
router.delete("/:id", protect, deleteRescueCase);

module.exports = router;