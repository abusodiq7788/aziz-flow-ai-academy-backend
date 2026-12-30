// =================================
// AZIZ FLOW USER ROUTES
// =================================

const protect = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();



const { 

    registerUser,

    loginUser


} = require("../controllers/userController");





// Register

router.post("/register", registerUser);



// Login

router.post("/login", loginUser);


router.get("/profile", protect, (req,res)=>{


    res.json({

        message:"Protected profile route",

        user:req.user

    });


});


module.exports = router;