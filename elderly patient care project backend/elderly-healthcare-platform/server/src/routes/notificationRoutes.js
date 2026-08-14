const router = require("express").Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");


const {
  getMyNotifications,
  markAsRead,
  createNotification,
} = require("../controllers/notificationController");



// User gets own notifications
router.get(
  "/",
  auth,
  getMyNotifications
);


// Mark notification read
router.patch(
  "/:id",
  auth,
  markAsRead
);


// Create notification
// Admin only
router.post(
  "/",
  auth,
  role("admin"),
  createNotification
);


module.exports = router;