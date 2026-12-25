 import verifyToken from "../utils/jwt.js";
import { isBlacklisted } from "../utils/token-blacklist.js";


function authenticate(req, res, next){
let id_tocken=req.headers.authorization;
if(!id_tocken || !id_tocken.startsWith("Bearer ")){
    return res.status(401).json({})
} else {
    const tocken=id_tocken.split(" ")[1];
   
   let blacky= isBlacklisted(tocken);
   if(blacky===true){return res.status(401).json({ message:"Token has been invalidated. Log in again." })}

  const verify= verifyToken(tocken);
  
  if(!verify){return res.status(401).json({message: "Invalid or expired token"})

} else{
req.user=verify;
    
    next();

}


}




}

export default authenticate;