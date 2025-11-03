const mongoose=require("mongoose");
const postSchema=new mongoose.Schema({
 authorId:String,
 text:String,
 image:String,
 likes:[String]
});
module.exports=mongoose.model("Post",postSchema);