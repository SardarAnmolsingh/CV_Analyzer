
require("dotenv").config()
const app = require("./src/app.js")
const connectdb= require("./src/Config/database.js")



connectdb();
const PORT =  3000;


app.listen (PORT,()=>{
  console.log(`The server is working on port${PORT}`)
}) 

