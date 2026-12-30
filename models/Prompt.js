// =================================
// AZIZ FLOW PROMPT MODEL
// =================================


const mongoose = require("mongoose");



const promptSchema = new mongoose.Schema({


    title: {

        type: String,
        required: true

    },


    description: {

        type: String,
        required: true

    },


    category: {

        type: String,
        required: true

    },


    price: {

        type: Number,
        default: 0

    },


    promptText: {

        type: String,
        required: true

    },


    image: {

        type: String,
        default: "default-prompt.jpg"

    },


    createdAt: {

        type: Date,
        default: Date.now

    }


});



const Prompt = mongoose.model("Prompt", promptSchema);



module.exports = Prompt;