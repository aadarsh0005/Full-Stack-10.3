const router=require("express").Router();
const Post=require("../models/Post");
const multer=require("multer");
const jwt=require("jsonwebtoken");

const upload=multer({dest:"uploads/"});

router.get("/", async(req,res)=>{ res.json(await Post.find()); });

router.post("/", upload.single("image"), async(req,res)=>{
 const token=req.headers.authorization?.split(" ")[1];
 const d=jwt.verify(token,"secret");
 const p=await Post.create({
   authorId:d.id,
   text:req.body.text,
   image:req.file?req.file.filename:null,
   likes:[]
 });
 res.json(p);
});

router.post("/like/:id", async(req,res)=>{
 const token=req.headers.authorization?.split(" ")[1];
 const d=jwt.verify(token,"secret");
 const p=await Post.findById(req.params.id);
 if(!p.likes.includes(d.id)){ p.likes.push(d.id); }
 await p.save();
 res.json({likes:p.likes.length});
});

module.exports=router;