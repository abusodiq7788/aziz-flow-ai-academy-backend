// =================================
// AZIZ FLOW COURSE MODEL
// =================================


const mongoose = require("mongoose");



// Lesson Schema

const lessonSchema = new mongoose.Schema({

    title: {

        type: String,

        required: true

    },


    videoUrl: {

        type: String,

        default: ""

    },


    prompt: {

        type: String,

        default: ""

    },


    description: {

        type: String,

        default: ""

    }


});





// Course Schema

const courseSchema = new mongoose.Schema({


    title: {

        type: String,

        required: true

    },


    description: {

        type: String,

        required: true

    },


    thumbnail: {

        type: String,

        default: ""

    },


    category: {

        type: String,

        default: "AI"

    },


    lessons: [

        lessonSchema

    ],



    createdAt: {

        type: Date,

        default: Date.now

    }


});





module.exports = mongoose.model("Course", courseSchema);