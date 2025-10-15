//for-of Array
let arr = [10, 20, 30, 40, 50];

//การใช้งาน array ในการเข้าถึงเเต่ละข้อมูล
console.log(arr[1]);
console.log(arr[4]);
console.log(arr);
arr[0] = 444;
console.log(arr);
console.log('===================================');

//การเข้าถึงข้อมูลใน array ด้วย for-of
for (let yyy of arr) {
    console.log(yyy*10);
}