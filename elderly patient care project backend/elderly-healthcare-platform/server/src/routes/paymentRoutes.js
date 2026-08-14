const express = require("express");

const router = express.Router();


const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");


const {

  createOrder,

  verifyPayment,

  getPayment,

  getPayments,

  releasePayout


} = require("../controllers/paymentController");





// =====================================
// USER GET SINGLE PAYMENT
// =====================================

router.get(

  "/:id",

  auth,

  getPayment

);





// =====================================
// USER CREATE RAZORPAY ORDER
// =====================================

router.post(

  "/create-order/:id",

  auth,

  role("user"),

  createOrder

);





// =====================================
// USER VERIFY RAZORPAY PAYMENT
// =====================================

router.post(

  "/verify",

  auth,

  role("user"),

  verifyPayment

);





// =====================================
// ADMIN GET ALL PAYMENTS
// =====================================

router.get(

  "/",

  auth,

  role("admin"),

  getPayments

);





// =====================================
// ADMIN RELEASE CAREGIVER MONEY
// =====================================

router.patch(

  "/release/:id",

  auth,

  role("admin"),

  releasePayout

);





module.exports = router;