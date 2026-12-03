const express = require("express");
const cors = require("cors");

const facilityRoutes = require("./routes/facilityRoutes");

const app = express();

const PORT = 5000;


// ===============================
// MIDDLEWARE
// ===============================

app.use(cors());

app.use(express.json());


// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {

    res.json({
        message: "EmergencyConnect Backend is running",
        status: "success"
    });

});


// ===============================
// FACILITY API ROUTE
// ===============================

app.use(
    "/api/facilities",
    facilityRoutes
);


// ===============================
// 404 ROUTE
// ===============================

app.use((req, res) => {

    res.status(404).json({
        error: "Route not found"
    });

});


// ===============================
// START SERVER
// ===============================

app.listen(PORT, () => {

    console.log(
        `EmergencyConnect Backend running at http://localhost:${PORT}`
    );

});