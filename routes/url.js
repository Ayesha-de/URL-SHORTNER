const express = require("express")
const router = express.Router();
const {
    handleUrlgenerator,
    handleUserRedirection,
    handleAnalytics
} = require("../controllers/url.js")



router.post("/",handleUrlgenerator)
router.get("/analytics/:newurl",handleAnalytics)
router.get("/:newurl" ,handleUserRedirection)


module.exports = router;
