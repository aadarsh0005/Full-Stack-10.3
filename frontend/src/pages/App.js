import React,{useEffect,useState} from 'react';

export default function App(){
 const [posts,setPosts]=useState([]);

 useEffect(()=>{
  fetch("http://localhost:5000/posts")
   .then(r=>r.json())
   .then(setPosts);
 },[]);

 return (
  <div style={{width:"600px",margin:"20px auto"}}>
   <h1>Social Media Feed</h1>
   {posts.map(p=>(
    <div key={p._id} style={{border:"1px solid #ccc",margin:"10px 0",padding:10}}>
     <p>{p.text}</p>
     {p.image && <img src={"http://localhost:5000/uploads/"+p.image} width="200" />}
     <p>Likes: {p.likes.length}</p>
    </div>
   ))}
  </div>
 );
}