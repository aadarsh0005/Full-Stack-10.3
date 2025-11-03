const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const auth=require("./routes/auth");
const posts=require("./routes/posts");

mongoose.connect("mongodb://localhost:27017/socialapp");

const app=express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/auth",auth);
app.use("/posts",posts);

app.listen(5000,()=>console.log("Backend running"));
