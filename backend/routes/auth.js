const router=require("express").Router();
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

router.post("/register", async(req,res)=>{
 const hashed=await bcrypt.hash(req.body.password,10);
 const u=await User.create({username:req.body.username,password:hashed});
 res.json(u);
});

router.post("/login", async(req,res)=>{
 const u=await User.findOne({username:req.body.username});
 if(!u) return res.status(400).json({msg:"no user"});
 const ok=await bcrypt.compare(req.body.password,u.password);
 if(!ok) return res.status(400).json({msg:"wrong"});
 const token=jwt.sign({id:u._id},"secret");
 res.json({token});
});

module.exports=router;