import path from "path";
import fs  from "fs";
 const DB_PATH = path.join(import.meta.dirname, "../data/users.json");


export function readUsers (){
    const data = fs.readFileSync(DB_PATH, "utf8").trim();
    if(!data){return []}
    return JSON.parse(data);


}



export function writeUsers (users ){
let data=JSON.stringify(users, null, 2)
 fs.writeFileSync(DB_PATH, data);


}


export function findByEmail (email) {
let data =readUsers ();
return data.find((array)=>array.email===email) || null;

};

export function findById (id) {
let data=readUsers ();
return data.find((array)=>array.id===id)||null;


}