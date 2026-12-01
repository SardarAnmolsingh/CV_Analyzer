const express = require("express")
const authroute= require("../src/Routes/auth.route")
const interviewroute = require("../src/Routes/interview.routes")
const cookieparser = require("cookie-parser")
const cors = require("cors")


const app = express()

app.use(express.json())
app.use(cookieparser())
app.use(cors({
  origin: process.env.FRONTEND_URL ,
  credentials: true,
}));

app.use("/api/auth",authroute)
app.use("/api/interview",interviewroute)



module.exports = app;