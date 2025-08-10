require('dotenv').config();  // needed to access .env in node js
const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB(); //connecting to Database

app.listen(3000 , ()=> {
    console.log("Server is running on port 3000");
})