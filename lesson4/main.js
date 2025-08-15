// Array - Map: ປຽບສະເໝືອນການເອົາມັນຝຣັ່ງມາແປສະພາບເປັນ french fries
// ? map() Transform each element and returns a new array ການປັບແປງແຕ່ລະອົງປະກອບ ແລ້ວສົ່ງຄ່າກັບຄືນໃໝ່
// Array - Filter: ຄັດສະເພາະໂຕທີ່ຜ່ານມາດຕະຖານ ຕາມເງື່ອນໄຂສະເພາະທີ່ເປັນຈິງ true ຈຶ່ງຈະເກັບເຂົ້າໄປໃນ array ຖ້າເປັນ false ໃຫ້ຕັດຖິ້ມໄປ 
// ? filter() Returns a new array with elements that pass the condition ສົ່ງຄ່າກັບຄືນອາເລໃໝ່ ພ້ອມກັບອົງປະກອບທີ່ຜ່ານເງື່ອນໄຂ
// Array - Reduce: ປຽບສະເໝືອນການເອົາມັນຝຣັ່ງເທື່ອລະສິ້ນມາບົດລວມກັນໃນຖ້ວຍໆດຽວ 
// ? reduce() Reduce array to a single value (e.g., sum) ການລວມຄ່າທີ່ຢູ່ໃນອາເລໃຫ້ເປັນຄ່າດຽວ

// ! -----------------------------------------------------------------------
// Array Map - ການແປງ array ກວດສອບຜົນການສອບເສັງຂອງນັກຮຽນວ່າໃຜເສັງ ຜ່ານ ແລະ ບໍ່ຜ່ານ
let scores1 = [45, 56, 79, 84, 49];
let passFailScores = scores1.map((score) => { // map ຕ້ອງມີ parameter
    if (score >= 50) {
        return "ຜ່ານ";
    }
    return "ບໍ່ຜ່ານ";
})

console.log(scores1);
console.log(passFailScores);

const numbers1 = [1, 2, 3, 4];
const squares = numbers1.map(num => num * num); // [1, 4, 9, 16]
// const squares = numbers1.map((num) => {
//     return num + num;
// })

console.log(numbers1);
console.log("ຜົນຄູນຂອງຄ່າໃໝ່ທີ່ອາເລສົ່ງກັບມາມີ " + squares);
console.log("============================ || ============================");

// ! -----------------------------------------------------------------------
// Array Filter - ການແປງ array ກວດສອບຜົນການສອບເສັງຂອງນັກຮຽນຄັດເລືອກເອົາສະເພາະແຕ່ນັກຮຽນທີ່ສອບເສັງຜ່ານມາເກັບໄວ້ໃນ array ໂຕໃໝ່
let scores2 = [79, 54, 66, 48, 45];
let passScores = scores2.filter((score) => { // filter ຕ້ອງມີ parameter
    return score >= 55;
})

console.log(scores2);
console.log(passScores);

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const evenNumbers = numbers2.filter(num => num % 2 === 0); // [2, 4, 6, 8]
// const evenNumbers = numbers2.filter((num) => {
//     return num % 2 === 0;
// })

console.log(numbers2);
console.log("ຄ່າທີ່ຢູ່ໃນອາເລທີ່ຫານ 2 ແລ້ວເສດ 0 ມີ " + evenNumbers);
console.log("============================ || ============================");

// ! -----------------------------------------------------------------------
// Array reduce - ການແປງ array ເພື່ອຫາຜົນລວມຄະແນນຂອງການສອບເສັງຂອງນັກຮຽນທຸກຄົນ

let scores3 = [82, 75, 48, 64, 36];
let sumScores = scores3.reduce((sum, score) => { // reduce(ຄ່າທີ່ໄດ້ຈາກຮອບທີ່ແລ້ວ, ຄ່າທີ່ສົ່ງມາໃນຮອບນີ້) 
    return sum + score; // ຄ່າທີ່ໄດ້ຈາກຮອບທີ່ແລ້ວ ບໍ່ວ່າຈະບວກກັນເທົ່າໃດຮອບ ກໍເອົາມາບວກກັນທີ່ລະຮອບໆໄປເລື້ອຍໆຈົນໄດ້ຜົນຮັບສຸດທ້າຍ
})

console.log(scores3);
console.log(sumScores);

const number3 = [2,4,6,8];
const sum1 = number3.reduce((accumulator, currentValue) => accumulator + currentValue, 0) 
// const sum2 = number3.reduce((accumulator, currentValue) => {
//     return accumulator + currentValue;
// })

console.log(number3);
console.log(sum1);
// console.log(sum2);
