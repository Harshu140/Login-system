
import express from "express";
import { findByEmail } from "../utils/db.js";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import  { readUsers } from "../utils/db.js";
import { writeUsers } from "../utils/db.js";
import { signToken } from "../utils/jwt.js";
import  authenticate   from "../middleware/authenticate.js";
import { blacklistToken } from "../utils/token-blacklist.js";
const router = express.Router();






router.post("/register" , async(req,res)=>{
    let email=req.body.email;
    let password=req.body.password;
if(!email ||!password){return res.status(400).json({msg:"Email and password are required"})}

  let mail= await findByEmail(email);

if(mail){return res.status(409).json({msg:"Email already in use"})}

let id=randomUUID();
const passwordHash = await bcrypt.hash(password, 10);


let object= {
id : id,
email:email,
passwordHash:passwordHash,
role :"user"
}

let array= await readUsers();
array.push(object);

 writeUsers(array);


let obj={
id:id,
email:email,
role :"user"
}


let tocken=signToken(obj);

res.status(201).json({
    message :"its for the user",
    token:tocken
})

})




















router.post("/login" , async(req,res)=>{

let email=req.body.email;
let password =req.body.password;

if(!email || !password){
   return  res.status(400).json({message:"Invalid credentials"})
}
let user= await findByEmail(email);
if(!user){ return res.status(401).json({message:"Invalid credentials"})}

let match=await bcrypt.compare(password, user.passwordHash);

if(match ===false){return  res.status(401).json({ message: "Invalid credentials" });

} else if(match===true) {

    let obj={
    id: user.id,
    email: user.email,
    role: user.role
    
    }
    let token= signToken(obj);
 res.status(200).json({ message: "Login successful", token});
}})


























//automatice firs from user into profine like in script frontend to backend bata send 

router.get("/profile" ,authenticate ,(req,res)=>{
res.json({user: req.user});
})









router.post("/logout", authenticate,(req,res)=>{
let tocken=req.headers.authorization.split(" ")[1];


blacklistToken(tocken);

res.json({message:"Logged out successfully"})


})












export default router;
