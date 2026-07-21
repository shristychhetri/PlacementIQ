
 import dotenv from "dotenv";
 dotenv.config();
  import "./config/db.js";
 import app from "./app.js";

const port = process.env.PORT || 5000;
app.listen(port, function(){
  console.log(`Server Connected on PORT ${port}`);
})