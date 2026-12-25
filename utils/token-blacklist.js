


const blacklist = new Set();



function blacklistToken (token){

blacklist.add(token);


}


function isBlacklisted (token) {
   
   let value= blacklist.has(token);
   return value;

}

export { blacklistToken, isBlacklisted };