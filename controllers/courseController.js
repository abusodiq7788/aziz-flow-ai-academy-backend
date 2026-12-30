// =================================
// AZIZ FLOW COURSE CONTROLLER
// =================================


const Course = require("../models/Course");




// GET ALL COURSES

const getCourses = async(req,res)=>{

    try{

        const courses = await Course.find();

        res.json(courses);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};





// CREATE COURSE

const createCourse = async(req,res)=>{


    try{


        const course = await Course.create(req.body);


        res.status(201).json(course);


    }catch(error){


        res.status(500).json({
            message:error.message
        });


    }


};






// UPDATE COURSE

const updateCourse = async(req,res)=>{


    try{


        const course = await Course.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new:true
            }

        );


        res.json(course);



    }catch(error){


        res.status(500).json({
            message:error.message
        });


    }


};






// DELETE COURSE

const deleteCourse = async(req,res)=>{


    try{


        await Course.findByIdAndDelete(req.params.id);



        res.json({

            message:"Course deleted successfully"

        });



    }catch(error){


        res.status(500).json({
            message:error.message
        });


    }


};


// =================================
// GET SINGLE COURSE
// =================================


const getCourseById = async(req,res)=>{


    try{


        const course = await Course.findById(req.params.id);



        if(!course){


            return res.status(404).json({

                message:"Course not found"

            });


        }



        res.json(course);



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};



module.exports = {


    getCourses,

    getCourseById,

    createCourse,

    updateCourse,

    deleteCourse


};