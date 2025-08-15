lyricArray = [
    'เกิดมาไม่เคย เจอใครเหมือนเธอ<br>หลับฝันละเมอ ภาพเธอคอยหลอนทุกคืน<br>หลับลงคราใด อยากนอนไม่ยอมตื่น<br>ก็ทุกค่ำคืน เจอเธอที่ปลายฟ้าไกล',
    'ก่อนที่เธอจะไป<br>เป็นของคนอื่น<br>เราจะคุยกันทั้งคืนจนจวบฟ้าสาง<br>ตั้งแต่วันที่เราได้พบทุกเรื่อง<br>ทุกอย่าง<br>อย่าให้ตกให้หลงไป<br>ทุกอย่างในใจ',
    'เธอคือทุกสิ่ง ในความจริงในความฝัน<br>คือทุกอย่างเหมือนใจต้องการ<br>เธอเป็นนิทาน ที่ฉันอ่าน<br>ก่อนหลับตาและนอนฝัน',
    'กะเข้าใจกะฮู้อยู่ ว่าเรื่องของเฮามันจบไปแล้ว<br>บ่ควรแอ๋วบ่ควรทักหา ย่านเขาสิว่าแล้วเจ้าสิผิดกัน<br>จักเป็นหยังน้อหัวใจ มักไปเฮ็ดให้เธอรำคาญ<br>บ่เข้าใจคือกันว่าซั่น จักเป็นหยังจั่งมันทักมา',
    'ชอบบรรยากาศ<br>แห่งการได้ร่ำเมรัย<br>ร่วมวงกับเพื่อนรู้ใจ<br>จะหาสุขใดไม่มีเปรียบปาน<br>เลิศรสบรั่นดี<br>น้ำแข็งโซดาเคล้าอารมณ์รัน<br>ก็เปิดประตูสวรรค์<br>ชั้นโสดาบันแห่งวันเมาๆ',
];

let randomButton = document.getElementById('random');
let stopButton = document.getElementById('stop');
let output = document.getElementById('output');

let timeoutId = 0;

randomButton.addEventListener('click', () => {

    // console.log(1);
    // ! setTimeout function
    timeoutId = setTimeout(() => {
        // console.log(2); // dalay ຄອບໄວ້ແຕ່ບ່ອນນີ້ ຂ້າງນອກບໍ່ກ່ຽວເຮັດວຽກປົກກະຕິ
        let number = lyricArray.length;
        let index = Math.floor(Math.random() * number);
        let lyric = lyricArray[index];
        output.innerHTML = lyric;
    }, 3000)

    stopButton.addEventListener('click', () => {
        clearTimeout(timeoutId);
    })

    // console.log(3);

    // ! setInterval function
    // timeoutId = setInterval(() => {
    //     let number = lyricArray.length;
    //     let index = Math.floor(Math.random() * number);
    //     let lyric = lyricArray[index];
    //     output.innerHTML = lyric;
    // }, 3000)

    // stopButton.addEventListener('click', () => {
    //     clearInterval(timeoutId);
    // })  

})