const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");


const {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService
} = require("../controllers/serviceController");



// USER VIEW SERVICES
router.get(
  "/",
  auth,
  getServices
);



// SINGLE SERVICE
router.get(
  "/:id",
  auth,
  getServiceById
);



// ADMIN CREATE SERVICE
router.post(
  "/",
  auth,
  role("admin"),
  createService
);



// ADMIN UPDATE SERVICE
router.put(
  "/:id",
  auth,
  role("admin"),
  updateService
);



// ADMIN DELETE SERVICE
router.delete(
  "/:id",
  auth,
  role("admin"),
  deleteService
);


module.exports = router;