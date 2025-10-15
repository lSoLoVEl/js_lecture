//Global คือ ใช้ที่ไหนก็ได้
//Local คือ ใช้เฉพาะภายในบล็อกนั้นๆ {...} เท่านั้น

//variable ตัวแปร
var data1 = 111; //เลี่ยงได้เลี่ยง เปลี่ยนค่าได้  เป็น global scope
let data2 = 222; //เเนะนำ เปลี่ยนค่าได้ เป็น local scope
const data3 = 333; //เเนะนำ เปลี่ยนค่าไม่ได้ เป็น local scope

console.log(data1);
console.log(data2);
console.log(data3);

console.log("===================================");
{
  var data4 = 444;
  let data5 = 555;
  const data6 = 666;
  console.log(data1);
  console.log(data2);
  console.log(data3);
  console.log(data4);
  console.log(data5);
  console.log(data6);
}

console.log("===================================");
console.log(data1);
console.log(data2);
console.log(data3);
console.log(data4);
// console.log(data5); Error
// console.log(data6); Error
