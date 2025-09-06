const express = require("express")
const url_routes = require("./routes/url")
const connectToMongo = require("./connection.js/url.js")
const {handleUserRedirection} = require("./controllers/url.js")
const url = require("./models/url.js")
const path = require("path")

const app = express()
app.use(express.json())

app.set("view engine" , "ejs")
app.set("views" , path.resolve("./views"))

connectToMongo("mongodb://127.0.0.1:27017/mydatabase").then(()=>{
    console.log("MongoDb is connected successfully...")
})
app.listen(8001,()=>{
    console.log("App is running on port 8001")
})
app.use("/url" , url_routes)
app.get("/test",(req,res)=>{
    return res.render('home')
})