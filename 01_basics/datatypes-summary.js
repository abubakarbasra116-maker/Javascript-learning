// Primnitive datatypes

// 7 types: String, Boolean, null , number , undefined, symbol,Bigint

// Reference (Non Primitive)

// basics are Array, Objects , Functions

//===============================================================
//  Stack (primitive) ..... heap (Non-Primitive )

let myutube= "ali"
let anothername= myutube
anothername= "abu"

console.log(myutube);
console.log(anothername);


let userone = {
    email: "abu@gmail.com",
    upi: "dvdj"
}

let usertwo= userone

usertwo.email= "hsh@gmail.com"


console.log(userone.email);
console.log(usertwo.email);

