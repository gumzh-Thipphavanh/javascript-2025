// Object - Constructor function (Constructor function = Function ທີ່ໃຊ້ສ້າງ Object), New (New ໃຊ້ຮັບ Object ໃໝ່ທີ່ຖືກສ້າງຂຶ້ນ)

// let person1 = {
//     fullname: 'Thipphavanh PHAILOTH',
//     phone: '020-5555 6666',
//     email: 'gumzhlayman@gmail.com',
// }

// let person2 = {
//     fullname: 'Bouaphan PHAILOTH',
//     phone: '020-5555 9999',
//     email: 'bouaphanpl@outlook.com',
// }
 
function people(fullname, phone, email) {
    // ຕົວແປຝັ່ງຂວາແມ່ນຕົວແປທີ່ເຮົາຮັບມາຕາມ parameter ທີ່ສົ່ງມາ ແລະ ສ່ວນ ຕົວແປຝັ່ງຊ້າຍແມ່ນຕົວແປທີ່ເຮົາສ້າງໃຫ້ໃໝ່
    this.fullname = fullname;
    this.phone = phone;
    this.email = email;
    this.talk1 = function() {
        console.log(this.fullname + " ລາວເວົ້າວ່າ: ເງິນມະຫາສານຈະຫຼັ່ງໄຫຼເຂົ້າມາຫາຂ້ອຍ!");
    },
    this.talk2 = function() {
        console.log(this.fullname + " ລາວເວົ້າວ່າ: ຂ້ອຍພ້ອມແລ້ວທີ່ຈະຮັບເອົາເງິນມະຫາສານເຫຼົ່ານັ້ນ!");
    }
}

let person1 = new people('Thipphavanh PHAILOTH','020-5555 6666','gumzhlayman@gmail.com');
// console.log(person1);
person1.talk1()
let person2 = new people('Bouaphan PHAILOTH','020-5555 9999','bouaphanpl@outlook.com');
// console.log(person2);
person2.talk2()
