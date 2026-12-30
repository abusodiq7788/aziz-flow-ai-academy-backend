// =================================
// AZIZ FLOW PROMPT ROUTES
// =================================


const express = require("express");

const router = express.Router();



const { testPrompt } = require("../controllers/promptController");





// Test Prompt Route

router.get("/", testPrompt);





module.exports = router;