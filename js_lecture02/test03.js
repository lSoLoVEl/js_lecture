//Operator

//Arithmetic
// + - * / % **
console.log(10 ** 2);

//increment,decrement
// ++ --

//Comparison
// > < >= <= ==  != ไม่คำนึงค่าเเละชนิดข้อมูล
// !== ===          คำนึงค่าเเละชนิดข้อมูล
console.log(10 == '10');     //true
console.log(10 === '10');   //false
console.log("===================================");
//Logical
// && || !

//Nullish Coalescing 
// ?? ดูหน้าเครื่องหมาย เป็น null หรือ undefined หรือไม่
let x = null
let y = 20
let z
console.log(x ?? 'hello')
console.log(y ?? 'hi')
console.log(z ?? 'WOW')
console.log("===================================");

//Ternary Operator
//condition ? true : false
console.log(10 < 20 ? 'Yes' : 'No')
console.log(500 < 200 ? 'Yes' : 200 < 300 ? 'hi' : 'No')

//Assignment Operator
// = += -= *= /= %= **=