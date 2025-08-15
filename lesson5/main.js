// Array Find: ໃຊ້ໃນການຄົ້ນຫາຂໍ້ມູນຈາກເງື່ອນໄຂທີ່ເຮົາກຳນົດ ໂດຍມັນເລີ່ມຈາກຂໍ້ມູນທຳອິດໄປຈົບທີ່ຂໍ້ມູນສຸດທ້າຍຂອງ array ຖ້າ find ມັນຄົ້ນຫາຂໍ້ມູນພົບເມື່ອໃດມັນຈະຄືນຄ່າຕົວນັ້ນມາໃຫ້ເຮົາແລ້ວມັນຈະຢຸດການທຳງານທັນທີ ແຕ່ຖ້າ find ມັນຍັງທຳການຄົ້ນຂໍ້ມູນໄປຈົນຂໍ້ມູນສຸດທ້າຍແລ້ວມັນຍັງບໍ່ພົບມັນກໍຈະສົ່ງຄ່າກັບມາໃຫ້ທີ່ເອີ້ນວ່າ undefined
// ? Find() Returns the first element that matches the condition ຄືນຄ່າທຳອິດທີ່ຢູໃນອາເລເມື່ອຖືກຕາມເງື່ອນໄຂ 
// Array FindIndex: ການເຮັດວຽກຈະຄ້າຍກັບ find ທຸກຢ່າງ ແຕ່ແຕກຕ່າງ ຄ່າທີຄືນມາແມ່ນຈະຄືນຄ່າ index ກັບມາ ຖ້າຄົ້ນຫາຂໍ້ມູນນັ້ນບໍ່ພົບ ມັນຈະຄືນຄ່າກັບມາໃຫ້ເຮົາເປັນເລກ -1
// ? FindIndex() Return the index of the first match ຄືນຄ່າ index ກັບມາເມື່ອກວດພົບທຳອິດຕາມເງື່ອນໄຂ
// Array Every: ໃຊ້ໃນການກວດສອບຂໍ້ມູນໃນ array ວ່າທຸກໆຂໍ້ມູນຜ່ານເງື່ອນໄຂທີ່ເຮົາກຳນົດບໍ່ ຖ້າທຸກຂໍ້ມູນຜ່ານເງື່ອນໄຂທີ່ເຮົາກຳນົດມັນຈະສົ່ງຄ່າກັບມາໃຫ້ເຮົາເປັນ true ແຕ່ຖ້າມີຂໍ້ມູນໃດໜຶ່ງທີ່ເຮັດໃຫ້ເງື່ອນໄຂທີ່ເຮົາກຳນົດບໍ່ຖືກຕ້ອງມັນຈະສົ່ງຄ່າກັບມາໃຫ້ເຮົາເປັນ false
// ? Every() Return true if all elements match the condition ຄືນຄ່າທີ່ເປັນຈິງກັບມາເມື່ອອົງປະກອບຖືກຕ້ອງຕາມເງື່ອນໄຂ
// Array Some: ໃຊ້ໃນການກວດສອບຂໍ້ມູນໃນ array ວ່າມີຂໍ້ມູນບາງໂຕໃດບໍ່ທີ່ຖືກຕາມເງື່ອນໄຂທີ່ເຮົາກຳນົດ ຂໍມີໂຕໃດໜຶ່ງຖືກຕ້ອງຕາມເງື່ອນໄຂຂອງເຮົາ some ກໍຈະສົ່ງຄ່າກັບມາເປັນ true ໃຫ້ ແຕ່ຖ້າວ່າທຸກຄ່າຂໍ້ມູນບໍ່ມີອັນໃດຖືກຕ້ອງຕາມເງື່ອນໄຂ some ຈະສົ່ງຄ່າກັບມາເປັນ false
// ? Some() Return true if at least one matches the condition ຄືນຄ່າທີ່ເປັນຈິງກັບມາຢ່າງໜ້ອຍໜຶ່ງຄ່າທີ່ຖືກຕ້ອງຕາມເງື່ອນໄຂ

// ! -----------------------------------------------------------------------
// Array Find: ຂຽນໂປຣແກມເພື່ອກວດສອບວ່ານັກຮຽນທີ່ສອບເສັງຕົກຄົນທຳອິດທີ່ຄົ້ນພົບໃນ array ລາວໄດ້ຄະແນນເທົ່າໃດ (ຄຳສັ່ງ find ຄ້າຍກັບ map & filter)
let scores1 = [54, 49, 79, 80, 23];
let failScores1 = scores1.find(score => score < 50);
// let failScores1 = scores1.find((score) => {
//     return score < 50;
// })

console.log(scores1);
console.log(failScores1);

const number1 = [1, 2, 3, 4, 5];
const firstGreaterThan1 = number1.find(num => num > 3); // short code
const firstGreaterThan2 = number1.find((num) => { // long code
    return num < 3;
})

console.log(number1);
console.log("find() ຄ່າທຳອິດທີ່ໃຫຍ່ກວ່າ 3 ແມ່ນ " + firstGreaterThan1);
console.log("find() ຄ່າທຳອິດທີ່ໜ້ອຍກວ່າ 3 ແມ່ນ " + firstGreaterThan2);
console.log("============================ || ============================");

// ! -----------------------------------------------------------------------
// Array FindIndex: ຂຽນໂປຣແກມເພື່ອກວດສອບວ່ານັກຮຽນທີ່ສອບເສັງຕົກຄົນທຳອິດທີ່ຄົ້ນພົບໃນ array ລາວຕົກຢູ່ໃນ index ຕຳແໜ່ງທີເທົ່າໃດ (ຄຳສັ່ງ find ຄ້າຍກັບ map & filter)
let scores2 = [54, 49, 79, 80, 23];
let failScores2 = scores2.findIndex(score => score < 50);
// let failScores2 = scores2.findIndex((score) => {
//     return score < 50;
// })

console.log(scores2);
console.log(failScores2);

const number2 = [1, 2, 3, 4, 5];
const indexOfFirstGreaterThan1 = number2.findIndex(num => num > 3); // short code
const indexOfFirstGreaterThan2 = number2.findIndex((num) => { // long code
    return num < 3;
})

console.log(number2);
console.log("findIndex() ຄ່າດັດສະນີ index ທຳອິດທີ່ໃຫຍ່ກວ່າ 3 ແມ່ນ " + indexOfFirstGreaterThan1);
console.log("findIndex() ຄ່າດັດສະນີ index ທຳອິດທີ່ໜ້ອຍກວ່າ 3 ແມ່ນ " + indexOfFirstGreaterThan2);
console.log("============================ || ============================");

// ! -----------------------------------------------------------------------
// Array Every: ຂຽນໂປຣແກມເພື່ອກວດສອບຄະແນນການສອບເສັງຂອງນັກຮຽນທຸກຄົນ ວ່ານັກຮຽນທຸກຄົນສອບຜ່ານເມິດທຸກຄົນບໍ່

let scores3 = [54, 49, 79, 80, 69];
let everyonePassed = scores3.every(score => score >= 50);
// let everyonePassed = scores3.every((score) => {
//     return score >= 50;
// })

console.log(scores3);
console.log(everyonePassed);

// * ຂຽນໂປຣແກມກວດສອບຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນ array ວ່າຫານ 2 ແລ້ວເສດ 0 ບໍ່, ຖ້າຄ່າທັງໝົດທີ່ຢູ່ໃນ array ຫານ 2 ແລ້ວເສດ 0 ແມ່ນຈະຖືກຕ້ອງຕາມເງື່ອນໄຂ ແຕ່ຖ້າມີຄ່າໃດໜຶ່ງທີ່ຫານໃຫ້ 2 ແລ້ວບໍ່ເສດ 0 ແມ່ນຈະບໍ່ຖືກຕ້ອງຕາມເງື່ອນໄຂຂອງ every() 
const number3 = [2, 4, 6, 8];
const allEven1 = number3.every(num => num % 2 === 0); // short code
const allEven2 = number3.every((num) => { // long code
    return num % 2 === 0;
})
console.log(number3);
console.log("every() ຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານຂາດແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + allEven1);
console.log("every() ຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານຂາດແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + allEven2);

const number4 = [2, 4, 5, 8];
const allEven3 = number4.every(num => num % 2 === 0); // short code
const allEven4 = number4.every((num) => { // long code
    return num % 2 === 0;
})
console.log(number4);
console.log("every() ຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານຂາດແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + allEven3);
console.log("every() ຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານຂາດແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + allEven4);

// ! -----------------------------------------------------------------------
// Array Some: ຂຽນໂປຣແກມເພື່ອກວດສອບຄະແນນການສອບເສັງຂອງນັກຮຽນທຸກຄົນ ວ່າຂໍໃຫ້ນັກຮຽນຄົນໃດໜຶ່ງສອບຜ່ານມັນຈະສົ່ງຄ່າກັບມາໃຫ້ເປັນ true
let scores4 = [54, 49, 62, 56, 99]; // 
let someonePassed = scores4.some((score) => {
    return score >= 60;
})

console.log(scores4);
console.log(someonePassed);

// * ຂຽນໂປຣແກມກວດສອບຄ່າແຕ່ລະໂຕທີ່ຢູ່ໃນ array ວ່າມີຄ່າໂຕໃດໜຶ່ງບໍ່ທີ່ຫານ 2 ແລ້ວເສດ ເອົາຕົວໃດໜຶ່ງກໍໄດ້ 
const number5 = [1, 3, 5]; // ຄືໂຕທີ 1 ບໍ່ມີຄ່າໂຕໃດຫານ 2 ແລ້ວເສດ 0 ເລີຍ ຈະສົ່ງຄ່າກັບມາເປັນ false
const hasEven5 = number5.some((num) => {
    return num % 2 === 0;
})
console.log(number5);
console.log("some() ຄ່າໂຕໃດໜຶ່ງກໍໄດ້ທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + hasEven5);

const number6 = [1, 2, 5]; // ຄືໂຕທີ 2 ແມ່ນມີເລກ 2 ທີ່ຢູ່ໃນ array ທີ່ຫານ 2 ແລ້ວເສດ 0 ມັນກໍຈະສົ່ງຄ່າກັບມາເປັນ true
const hasEven6 = number6.some((num) => {
    return num % 2 === 0;
})
console.log(number6);
console.log("some() ຄ່າໂຕໃດໜຶ່ງກໍໄດ້ທີ່ຢູ່ໃນອາເລທັງໝົດທີ່ຫານແລ້ວເສດ 0 ຜົນການຄືນຄ່າ " + hasEven6);