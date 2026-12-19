// import express from "express";
// import sum from "./sum.js";

// const app = express();
// const x = 8080;


// app.get("/", (req, res) => {
//   res.send("<h1>Welcome to the Home page!</h1>");
// });


// app.get("/ankit", (req, res) => {
//   res.send("<h1>Welcome to the Ankit page!</h1>");
// });


// app.listen(x, () => {
//   console.log(`Server is running on http://localhost:${x}`);
// });

import express from "express";
const app=express();
const Port=8080;

app.get("/",(req,res)=>{
  res.send("<h1>sanjana</h1>")
});



app.listen(Port,()=>{
  console.log(`Server is running on http://localhost:${Port}`)
});