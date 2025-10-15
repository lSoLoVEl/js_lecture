//for-in Object
let obj = {
  name: "john",
  age: 30,
  city: ["New York", "London"],
  food: {
    favorite: "Pizza",
    dislike: "Burger",
  },
};

//การใช้งาน object ในการเข้าถึงเเต่ละข้อมูล
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log(obj.food);
console.log(obj.food.favorite);
obj.name = "Mike";
obj.age = 20;
obj.city[0] = "Bangkok";
obj.city[1] = "Chiangmai";
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log('===================================');

//การเข้าถึงข้อมูลใน object ด้วย for-in
for (let xxx in obj) {
    console.log(xxx);
    console.log(obj[xxx]);
}
