// Create a new router
const express = require("express");
const router = express.Router();

// Handle the main routes

router.get("/", (req, res) => res.send("Hello World!")); 

router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));

router.get('/contact', (req, res) => res.send ('<h1>These are my contact details</h1> <p>Email: shuss033@campus.goldsmiths.ac.uk</p> <p>Phone: 01234567890</p>')) //Contact route

router.get('/date', (req, res) => res.send ('<h1>Current Date</h1><p id="p1"></p><script> var date = new Date(); document.getElementById("p1").innerHTML = date; </script> ')) //Date route //Script to show current date and time then displays it in the paragraph 

// Export the router object so index.js can access it
module.exports = router;
