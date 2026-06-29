const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/cafeDB")
.then(()=>console.log("MongoDB Connected"))
.catch((err)=>console.error("MongoDB Connection Error:", err.message));

app.use("/contact",require("./routes/contact"));
app.use("/reservation",require("./routes/reservation"));

app.listen(5000,()=>{
console.log("Server Running");
});