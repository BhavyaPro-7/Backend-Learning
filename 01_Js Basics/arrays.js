// Fundamentals of JavaScript:
// arrays and objects
// functions return
// async js coding
// forEach map filter indexOf

var arr = [1,2,3,4];
arr.forEach(function(val){
    console.log(val);
})


let map = arr.map(function(val){
    return val*2;
})
console.log(map);

arr.find(function(val){
    if(val==2) return val
})
// find finds the first element and if the element is not present it returns undefined

arr.indexOf(3);
