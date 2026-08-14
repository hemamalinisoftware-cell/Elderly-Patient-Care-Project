const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

const {
  getDashboardStats,
} = require("../controllers/adminAnalyticsController");


// Admin dashboard analytics

router.get(
  "/dashboard",
  auth,
  role("admin"),
  getDashboardStats
);


module.exports = router;