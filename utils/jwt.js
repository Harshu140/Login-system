
import jwt from "jsonwebtoken";

export function signToken(payload){

let tocken =jwt.sign( payload , process.env.JWT_SECRET, { expiresIn: "1h" });
return tocken;


}


export function  verifyToken(token){
try{    
let verify=jwt.verify(token,process.env.JWT_SECRET);
return verify;

} catch(err){

    return null;

}}