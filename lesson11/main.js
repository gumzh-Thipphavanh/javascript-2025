// * ການໃຊ້ ID ຄ້າຍກັບເລກບັດປະຊາຊົນໃຊ້ໄດ້ແຕ່ຄັ້ງດຽວ
// let message = document.getElementById('message-2');
// message.innerHTML = 'No pressure, no diamonds - ไม่มีความกดดัน ก็ไม่มีความสำเร็จที่ยิ่งใหญ่';

// * ສ່ວນການໃຊ້ Class ຄ້າຍກັບນາມສະກຸນ ເຊິ່ງເຮົາສາມາດໃສ່ class ໃນ Tag html ຫຼາຍໆອັນເໝືອນກັນໄດ້
// let messages = document.getElementsByClassName('message');
// for(let i = 0; i < messages.length; i++) {
//     messages[i].innerHTML = 'Whatever you are, be a good one - เป็นอะไรก็ได้ที่คุณเป็น แค่เป็นคนดีก็พอ'
// }

// * ການໃຊ້ querySelector & querySelectorAll ຄ້າຍກັບ ClassName ແຕ່ຂໍ້ຄວາມທາງໃນສິ່ງທີ່ຕ້ອງໃສ່ໄປຄື css selector ໝາຍຄວາມວ່າເຮົາຂຽນ css ໃຫ້ເລືອກ html ແນວໃດ ເຮົາກໍຕ້ອງຂຽນໃນ javascript ແນວນັ້ນ
// let messages = document.querySelectorAll('.message');
// ! for loop
// for(let i = 0; i < messages.length; i++) {
//     messages[i].innerHTML = 'Make each day your masterpiece - จงทำแต่ละวันให้เป็นผลงานชิ้นเอกของคุณ'
// }
// ! forEach loop
// messages.forEach((msg) => {
//     msg.innerHTML = 'You never fail until you stop trying - คุณจะไม่ล้มเหลวจนกว่าคุณจะหยุดพยายาม';
// })

// let message = document.querySelector('#message-3'); // ເຈາະຈົງ
// message.innerHTML = 'Everything you can imagine is real - ทุกสิ่งที่คุณจินตนาการมันสามารถเป็นจริงได้';

let message = document.querySelector('.message'); // ຖ້າມັນກວດເຫັນອັນໃດກ່ອນມັນຈະເອົາມາສະແດງ
message.innerHTML = 'Everything you can imagine is real - ทุกสิ่งที่คุณจินตนาการมันสามารถเป็นจริงได้';