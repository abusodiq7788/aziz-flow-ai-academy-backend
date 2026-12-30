// ================================
// AZIZ FLOW AI ACADEMY SERVER
// ================================


const express = require("express");

const cors = require("cors");

require("dotenv").config();


const connectDB = require("./config/database");


const app = express();




// ================================
// CONNECT DATABASE
// ================================

connectDB();




// ================================
// MIDDLEWARE
// ================================


app.use(cors({

    origin: "*",

    methods: [
        "GET",
        "POST",
        "PUT",
        "DELETE"
    ],

    allowedHeaders: [
        "Content-Type",
        "Authorization"
    ]

}));


app.use(express.json());





// ================================
// TEST ROUTE
// ================================


app.get("/", (req,res)=>{


    res.send(
        "Aziz Flow AI Academy Backend Running 🚀"
    );


});





// ================================
// ROUTES
// ================================


const userRoutes = require("./routes/userRoutes");

app.use(
    "/api/users",
    userRoutes
);




const courseRoutes = require("./routes/courseRoutes");

app.use(
    "/api/courses",
    courseRoutes
);




const promptRoutes = require("./routes/promptRoutes");

app.use(
    "/api/prompts",
    promptRoutes
);






// ================================
// SERVER START
// ================================


const PORT = process.env.PORT || 5000;



app.listen(PORT, ()=>{


    console.log(
        `Aziz Flow Backend running on port ${PORT}`
    );


});