const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const caregiverRoutes = require("./routes/caregiverRoutes");
const adminRoutes = require("./routes/adminRoutes");
const patientRoutes = require("./routes/patientRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const careNoteRoutes = require("./routes/careNoteRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const adminAnalyticsRoutes = require("./routes/adminAnalyticsRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");


const app = express();


// ===============================
// MIDDLEWARE
// ===============================

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


app.use(express.json());



// ===============================
// TEST ROUTE
// ===============================

app.get("/", (req,res)=>{

  res.json({
    message:"Elderly Healthcare API Running"
  });

});



// ===============================
// API ROUTES
// ===============================


app.use(
  "/api/auth",
  authRoutes
);


app.use(
  "/api/users",
  userRoutes
);


app.use(
  "/api/bookings",
  bookingRoutes
);


app.use(
  "/api/caregivers",
  caregiverRoutes
);


app.use(
  "/api/admin",
  adminRoutes
);


app.use(
  "/api/admin/analytics",
  adminAnalyticsRoutes
);


app.use(
  "/api/patients",
  patientRoutes
);


app.use(
  "/api/services",
  serviceRoutes
);


app.use(
  "/api/carenotes",
  careNoteRoutes
);


app.use(
  "/api/reviews",
  reviewRoutes
);


app.use(
  "/api/complaints",
  complaintRoutes
);


app.use(
  "/api/notifications",
  notificationRoutes
);



// ===============================
// PAYMENT ROUTES
// ===============================

app.use(
  "/api/payments",
  paymentRoutes
);



// ===============================
// API NOT FOUND
// KEEP LAST
// ===============================

app.use((req,res)=>{

  res.status(404).json({

    message:"API route not found",

    path:req.originalUrl

  });

});


module.exports = app;