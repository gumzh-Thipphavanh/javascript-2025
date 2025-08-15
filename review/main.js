// ========== START LESSON 1 ==========
// Normal function
// function sayHello1() {
//     console.log("Hello, first welcome");
// }

// Arrow function
// let sayHello2 = () => {
//     console.log("Hello, second welcome");
// }

// Call function
// sayHello1();
// sayHello2();

// Call function by clicking button
// Normal function
// let btnAction1 = document.getElementById('btn-action-1');

// btnAction1.addEventListener('click', function(){
//     console.log("Click normal function");
// })

// Arrow function 
// let btnAction2 = document.getElementById('btn-action-2');

// btnAction2.addEventListener('click', () => {
//     console.log("Click arrow function");
// })
// ========== END LESSON 1 ==========
// ! -------------------------------------------------------------
// ========== START LESSON 2 ==========
// Array
// let animals = ['Lion','Elephant','Horse','Monkey','Chicken','Dog'];
// let footballClub = ['Liverpool','Arsenal','Manchester City','Chelsea','New Castle','Aston Villa'];
// animals[0] = "Tiger"; // ການແທນທີ່ array ຂອງ index ນັ້ນ
// console.log(footballClub);

// Array function push ແມ່ນການເພີ່ມຂໍ້ມູນຕົວສຸດທ້າຍເຂົ້າໃນ array
// animals.push('Pig','Rat')
// console.log(animals);

// Array function pop ແມ່ນການລົບຂໍ້ມູນຕົວສຸດທ້າຍອອກຈາກ array
// animals.pop();
// console.log(animals);

// Array function splice ແມ່ນການເພີ່ມ ຫຼື ລົບຂໍ້ມູນໃນ array - splice(ຕຳແໜ່ງອ້າງອີງຂໍ້ມູນ, ຈຳນວນທີ່ຈະລົບ, ຂໍ້ມູນທີ່ຈະເພີ່ມໃສ່)

// ຕົວຢ່າງການເພີ່ມຂໍ້ມູນ
// animals.splice(3, 0, 'Pig');
// console.log(animals);

// ຕົວຢ່າງການລົບຂໍ້ມູນ
// animals.splice(2,1)
// console.log(animals);

// ສະແດງຈຳນວນທັງໝົດທີ່ມີໃນ array
// console.log("ຈຳນວນຂໍ້ມູນທີ່ຢູ່ໃນ array ທັງໝົດມີ " + footballClub.length + " ລາຍການຂໍ້ມູນ");

// ========== END LESSON 2 ==========
// ! -------------------------------------------------------------
// ========== START LESSON 3 ==========
// Array with For Loop & ForEach Loop
// let group1 = [45, 59, 66, 84, 39, 49, 74, 82, 35, 95];
// let passed1 = 0;
// let notPass1 = 0;

// // For Loop (ວີທີຮູບແບບເກົ່າ)
// for(let i = 0; i < group1.length; i++) {
//     if(group1[i] >= 55) {
//         passed1++;
//     } else {
//         notPass1++;
//     }
// }

// console.log("ຈຳນວນນັກສອບເສັງທັງໝົດມີຈຳນວນ " + group1.length);
// console.log("ຈຳນວນນັກສອບເສັງທີ່ ຜ່ານ ມີຈຳນວນ " + passed1);
// console.log("ຈຳນວນນັກສອບເສັງທີ່ ບໍ່ຜ່ານ ມີຈຳນວນ " + notPass1);

// console.log("================== || ==================");

// let group2 = [33, 47, 99, 82, 54, 64, 74, 84, 36, 39, 65, 89];
// let passed2 = 0;
// let notPass2 = 0;

// // ForEach (ວີທີຮູບແບບໃໝ່)
// group2.forEach((score) => {
//     if(score >= 55) {
//         passed2++;
//     } else {
//         notPass2++;
//     }
// })

// console.log("ຈຳນວນນັກສອບເສັງທັງໝົດມີຈຳນວນ " + group2.length);
// console.log("ຈຳນວນນັກສອບເສັງທີ່ ຜ່ານ ມີຈຳນວນ " + passed2);
// console.log("ຈຳນວນນັກສອບເສັງທີ່ ບໍ່ຜ່ານ ມີຈຳນວນ " + notPass2);
// ========== END LESSON 3 ==========
// ! -------------------------------------------------------------
// ========== START LESSON 4 ==========
// ? Array Map() Transform each element and returns a new array - ການປັບແປງຄ່າແຕ່ລະອົງປະກອບທີ່ຢູ່ໃນອາເລ ແລ້ວສົ່ງຄ່ານັ້ນກັບຄືນອອກມາ
// let scores = [45, 59, 66, 84, 39, 49, 74, 82, 35, 95];
// // ຂຽນໂປຣແກມຄຳນວນຊອກຫາວ່ານັກສຶກສາທີ່ສອບເສັງ ຜ່ານ ແລະ ບໍ່ຜ່ານ ມີທັງໝົດຈັກຄົນ
// let passedFailScore = scores.map((score) => {
//     if (score >= 55) {
//         return 'Passed - ຜ່ານ'
//     }
//     return 'Not Passed - ບໍ່ຜ່ານ'
// })

// console.log(passedFailScore);

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const numbers = [13, 22, 32, 41, 52, 61, 76, 82, 99, 125, 312, 356, 224, 982];
// const squares = numbers.map((number) => {
//     if (number % 2 === 0) {
//         return 'ຫານ 2 ເສດ 0'
//     }
//     return 'ບໍ່ຫານຂາດ'
// })

// console.log('ກຸ່ມເລກ: ' + numbers);
// console.log(squares);

// ? Array Filter() Returns a new array with elements that pass the condition - ສົ່ງຄ່າກັບຄືນອາເລໃໝ່ ພ້ອມກັບອົງປະກອບຄ່າທີ່ຜ່ານເງື່ອນໄຂທີ່ເຮົາກຳນົດ
// let scores = [45, 59, 66, 84, 39, 49, 74, 82, 35, 95];
// // ຂຽນໂປຣແກມຄຳນວນຊອກຫາວ່ານັກສຶກສາທີ່ສອບເສັງ ຜ່ານ ມີກຸ່ມຄະແນນໃດແດ່? ມີຈັກຄົນ? ບໍ່ຜ່ານ ມີກຸ່ມຄະແນນໃດແດ່? ມີຈັກຄົນ? ເຈາະຈົງເອົາສະເພາະນັກຮຽນທີ່ສອບເສັງ ຜ່ານ ແລະ ບໍ່ຜ່ານ 
// let passedScore = scores.filter((pass) => {
//     return pass >= 55;
// })
// let FailScore = scores.filter((fail) => {
//     return fail < 55;
// })

// console.log('ກຸ່ມຄະແນນ: ' + scores);
// console.log('ເສັງຜ່ານ: ' + passedScore);
// console.log('ບໍ່ຜ່ານ: ' + FailScore);

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const numbers = [13, 22, 32, 41, 52, 61, 76, 82, 99, 125, 312, 356, 224, 982];
// const squares = numbers.filter((number) => {
//     return number % 2 === 0;
// })

// console.log('ກຸ່ມເລກ: ' + numbers);
// console.log(squares);

// ? Array Reduce() Reduce array to a single value (e.g., sum) ການລວມຄ່າທີ່ຢູ່ໃນອາເລໃຫ້ເປັນຄ່າດຽວ
let scores = [45, 59, 66, 84, 39, 49, 74, 82, 35, 95];
// ຂຽນໂປຣແກມຄຳນວນຊອກຫາວ່ານັກສຶກສາທີ່ສອບເສັງຄະແນນລວມກັນທັງໝົດມີເທົ່າໃດ? 
let sumScore = scores.reduce((sum, score) => { // reduce(ຄ່າທີ່ໄດ້ຈາກຮອບທີ່ແລ້ວ, ຄ່າທີ່ໄດ້ສົ່ງມາໃນຮອບນີ້)
    return sum + score;
})

console.log('ກຸ່ມຄະແນນ: ' + scores);
console.log('ຜົນລວມຄະແນນທັງໝົດ: ' + sumScore);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const numbers = [13, 22, 32, 41, 52, 61, 76, 82, 99, 125, 312, 356, 224, 982];
const squares = numbers.reduce((square, number) => {
    // return square * number;
    return square + number;
})

console.log('ກຸ່ມເລກ: ' + numbers);
console.log(squares);
// ========== END LESSON 4 ==========
