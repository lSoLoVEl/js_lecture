// เรียก Single Line Comment
/*
เรียก Multi Line Comment
*/

// คำสั่งสำหรับ Dev. ในการ debug คำใดๆ ออกมาแสดงที่ Console
// String
console.log("Hello World ${1 + 1}");
console.log('Hello World ${1 + 1}');
console.log(`Hello World ${1 + 1}`); // Template String
//number
console.log(123); //integer
console.log(120.50); //float
//boolean
console.log(true);
console.log(false);
//null
console.log(null);
//array
console.log([1, 2, 3, 4, 5]);
console.log([111,222,'AAA',true]);
console.log([1, "b", true, null, [1, 2, 3],{name: "John",
    age: 30,}]);
//object
console.log({
    name: "John",
    age : 30,
    isMarried: true,
    address : {
        city: "Bangkok",
        country : "Thailand"
    }
})
//undefined
let x
console.log(x)