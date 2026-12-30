// =================================
// AZIZ FLOW AUTH MIDDLEWARE
// =================================


const jwt = require("jsonwebtoken");





const protect = (req, res, next)=>{


    try{


        // Get token from header

        const token = req.headers.authorization;



        if(!token){


            return res.status(401).json({

                message:"No token provided"

            });


        }





        // Remove Bearer text

        const tokenValue = token.split(" ")[1];





        // Verify token

        const decoded = jwt.verify(

            tokenValue,

            process.env.JWT_SECRET

        );





        // Attach user information

        req.user = decoded;





        next();





    }catch(error){


        res.status(401).json({

            message:"Invalid token"

        });


    }


};






module.exports = protect;