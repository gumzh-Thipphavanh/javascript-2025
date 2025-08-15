// ========== Array [0, 1, 2] ==========
let animals = ['Lion', 'Elephant', 'Horse'];

// ການເຂົ້າເຖິງຂໍ້ມູນໃນຕຳແໜ່ງໃດຂອງ array ແມ່ນເຮົາຕ້ອງກຳນົດເລກ index ໃຫ້ກັບ array ນັ້ນ
console.log(animals);
// console.log(animals[0]);

// ສົມມຸດວ່າເຮົາຢາກປ່ຽນຂໍ້ມູນຂອງ Lion ເປັນ Tiger
// animals[0] = "Tiger";
// console.log(animals[0]);

// ຄຳສັ່ງຂອງ array ຫຼື ພາສາສາກົນເຂົ້າເອີ້ນວ່າ method array
// ກຸ່ມທີ 1 ເລີ່ມຈາກການເພີ່ມ ແລະ ລົບຂໍ້ມູນອອກຈາກຕຳແໜ່ງທຳອິດ ແລະ ຕຳແໜ່ງສຸດທ້າຍຂອງ array ຈະມີ 4 ຄຳສັ່ງຄື:
// 1. unshift = ແມ່ນການເພີ່ມຂໍ້ມູນຕົວທຳອິດເຂົ້າໃນ array 
// 2. push = ແມ່ນການເພີ່ມຂໍ້ມູນຕົວສຸດທ້າຍເຂົ້າໃນ array 
// animals.push('Monkey');
// console.log(animals);
// 3. shift = ແມ່ນການລົບຂໍ້ມູນຕົວທຳອິດອອກຈາກ array 
// 4. pop = ແມ່ນການລົບຂໍ້ມູນຕົວສຸດທ້າຍອອກຈາກ array 
// animals.pop();
// console.log(animals);

// ກຸ່ມທີ 2 ການເພີ່ມ ຫຼື ລົບຂໍ້ມູນອອກຈາກຕຳແໜ່ງທີ່ເຮົາກຳນົດ ເຊິ່ງທັງສອງຢ່າງການເພີ່ມລົບໃຊ້ຄຳສັ່ງດຽວກັນທີເອີ້ນວ່າ splice(ຕຳແໜ່ງຕົວອ້າງອີງຂໍ້ມູນ, ຈຳນວນຕົວທີ່ຈະລົບ, ຂໍ້ມູນທີ່ຈະເພີ່ມໃສ່)
// ຕົວຢ່າງ: ເຮົາຈະເພີ່ມຂໍ້ມູນ Monkey ເຂົ້າໄປແຊກລະຫວ່າງ Lion & Elephant
// animals.splice(1, 0, 'Monkey');
// console.log(animals);
// ຕົວຢ່າງ: ການໃຊ້ splice ເພື່ອເປັນການລົບຂໍ້ມູນເຮົາຈະລົບຂໍ້ມູນຂອງ Elephant ແຕ່ຕົວດຽວ
// animals.splice(1, 1)
// console.log(animals);

// ການນັບຈຳນວນສະມາຊິກໃນ array ວ່າມີຈັກອັນ
// console.log(animals.length);

