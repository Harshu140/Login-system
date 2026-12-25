import express from "express";
import  authenticate  from "../middleware/authenticate.js";

import  authorizeRole  from "../middleware/authorize.js";

import { readUsers } from "../utils/db.js";
const router = express.Router();



router.get("/users" ,authenticate ,  authorizeRole("admin"),(req,res)=>{
    
    
  let data=  readUsers().map(({ passwordHash, ...user }) => user);
return res.json({ users: data });

})









export default router;