// * Create an object
// let person = {
//     firstname: 'Thipphavanh',
//     lastname: 'PHAILOTH',
//     age: 32,
//     phone: '020-51649598',
//     email: 'thipphavanhphailoth@gmail.com',
// }
// person.firstname = "Bouaphan";
// console.log(person);
// console.log("ຊື່ແທ້: "+ person.firstname);
// console.log("ນາມສະກຸນ: "+ person.lastname);
// console.log("ອາຍຸ: "+ person.age);
// console.log("ເບີໂທ: "+ person.phone);
// console.log("ອີເມວ: "+ person.email);

// * Create objects with array and using forEach loop
let employees = [
    {
        firstname: 'Thipphavanh',
        lastname: 'PHAILOTH',
        age: 32,
        phone: '020-5555 5555',
        email: 'thipphavanhphailoth@gmail.com',
    },
    {
        firstname: 'Kitsana',
        lastname: 'XAYBOUNNAM',
        age: 32,
        phone: '020-1111 1111',
        email: 'kitsanaxbn@gmail.com',
    },
    {
        firstname: 'Khampaserth',
        lastname: 'KEOPHOMMACHAK',
        age: 33,
        phone: '020-2222 2222',
        email: 'khampaserthkpmc@gmail.com',
    },
    {
        firstname: 'Sengchoy',
        lastname: 'SENGSING',
        age: 36,
        phone: '020-3333 3333',
        email: 'sengchoyss@gmail.com',
    },
    {
        firstname: 'Anousack',
        lastname: 'PHUANGLASY',
        age: 32,
        phone: '020-4444 4444',
        email: 'anousackpls@gmail.com',
    },
    {
        firstname: 'Vanhnapha',
        lastname: 'THAMMAVONG',
        age: 34,
        phone: '020-4444 4444',
        email: 'vanhnaphatmv@gmail.com',
    },
];

employees.forEach((employee) => {
    console.log(employee);
    console.log("ຊື່ແທ້: " + employee.firstname);
    console.log("ນາມສະກຸນ: " + employee.lastname);
    console.log("ອາຍຸ: " + employee.age);
    console.log("ເບີໂທ: " + employee.phone);
    console.log("ອີເມວ: " + employee.email);
})
