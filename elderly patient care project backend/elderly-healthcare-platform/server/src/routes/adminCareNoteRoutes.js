const express = require("express");

const router = express.Router();


const auth = require("../middlewares/authMiddleware");

const role = require("../middlewares/roleMiddleware");


const {
  getAllCareNotes
} = require("../controllers/adminCareNoteController");



router.get(

  "/",

  auth,

  role("admin"),

  getAllCareNotes

);



module.exports = router;