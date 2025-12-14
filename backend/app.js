const express = require('express');
const app = express()
const port = 5000;
const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://shubhidubey05_db_user:CegoI8ltjGgDhfmw@cluster0.wkpjk52.mongodb.net/?appName=Cluster0")
const { mongoUrl } = require("./keys");
//const cors = require("cors");
//app.use(cors())
require('./models/model')
//require('./models/post')
app.use(express.json())
app.use(require("./routes/auth"))
//app.use(require("./routes/createPost"))
//app.use(require("./routes/user"))


mongoose.connection.on("connected", () => {
    console.log("successfully connected to mongo")
})

mongoose.connection.on("error", () => {
    console.log("not connected to mongodb")
})
app.listen(port, () => {
    console.log("server is running on port" + " " + port)

})