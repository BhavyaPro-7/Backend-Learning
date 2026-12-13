let obj = {
    name:"Bhavya",
    age:17

    // khuchbhi : khuchbhi inside curly braces is called and object.

    //key: value -- pair,


}

console.log(obj.name);

Object.freeze(obj);
// This freezes the object and now we can't add or change any elements inside in the object

//How to measure the length of the function -- 
// Length of the function == no.of paramereters in the function
// at the core of a function it's an object


// asyn js coding -- 

//jo bhi code async nature ka ho use side stack me bhejdo and agle code ko chalao jo bhi sync nature ka ho,
// jab hbi sara sync code chal jaye tab check karo ki async code complete hua ya nahi and aagar woh complete
// hua ho toh use main stack me lao and chala do.

async function abcd(){
    var blob = await fetch(URL);
    var ans = await blob.json();
    console.log(ans);
}
abcd();
