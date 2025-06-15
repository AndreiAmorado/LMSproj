module.exports.mongoDB = {}

const express = require("express");
const cors = require("cors");
const db = require("./config/db")
require('dotenv').config()
const passport = require('passport');
require('./config/passport');

const userRoutes = require("./routes/user.route");
const courseRoutes = require("./routes/course.route");
const enrollmentRoutes = require("./routes/enrollment.route")

const app = express();
//MongoDB Connection
db.dbconnect()

//To be updated
const corsSettings = {
	origin: '*'
}


app.use(passport.initialize());
app.use(cors(corsSettings));
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/users", userRoutes)
app.use("/courses", courseRoutes)
app.use("/enrollments", enrollmentRoutes)

app.listen(process.env.PORT || 6969, () => {
	console.log(`API now listening on port ${process.env.PORT || 6969}`)
});
