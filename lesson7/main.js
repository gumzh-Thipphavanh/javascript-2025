// * Create an object with method (function)

// let firstname = "ສົມລັງສີ";
// let lastname = "ສີຈັນທາ";
// let person1 = {
//     firstname: 'Thipphavanh',
//     lastname: 'PHAILOTH',
//     age: 32,
//     phone: '020-51649598',
//     email: 'thipphavanhphailoth@gmail.com',
//     talk() {
//         // ການທີ່ຈະເອີ້ນໃຊ້ຂໍ້ມູນຕ່າງໆພາຍໃນ object ຢ່າລືມຂຶ້ນຕົ້ນດ້ວຍ this
//         console.log(this.firstname + ' ' + this.lastname + " ລາວເວົ້າວ່າ: ເງິນມະຫາສານຈະຫຼັ່ງໄຫຼເຂົ້າມາຫາຂ້ອຍ!"); 
//     },
// }

// person1.talk()

// * Create an object2 with method (function)

let person2 = {
    firstname: 'ທິບພາວັນ',
    lastname: 'ໄພໂລດ',
    age: 36,
    phone: '020-2892 4594',
    email: 'gumzhlayman@gmail.com',
    ageDetail() {
        if(this.age > 35) {
            return 'ອາຍຸເກີນເກນ';
        } else if(this.age < 32) {
            return 'ອາຍຸຫຼຸດເກນ';
        } 
        return 'ອາຍຸຢູ່ໃນເກນພໍດີ';
    }
}

console.log("ອາຍຸຂອງຄົນຜູ້ນີ້: " + person2.ageDetail());


