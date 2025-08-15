// * <====== Lesson 2: console ======>
// console.log("Hi JavaScript!");

// * <====== Lesson 3: variable ======>
// let x = 2;
// let y = 10;s
// let z = x + y;
// console.log(z);

// * <====== Lesson 4: DataType ======>
// === Type Number ===
// let a = 5;
// let b = 9;
// console.log(a + b);

// === Type String ===
// let c = '13';
// let d = '15';
// console.log(c + d);

// let x = 13;
// let y = Number('15');
// console.log(x + y);

// let e = String(12);
// let f = '16';
// console.log(e + f);

// * <====== Lesson 5: Operator ======>

// * Level 1:
// a1 = 3 + 2;     // 5
// console.log(a1);
// a2 = 3 - 2;     // 1
// console.log(a2);
// a3 = 3 * 2;     // 6
// console.log(a3);
// a4 = 3 / 2;     // 1.5
// console.log(a4);
// a5 = 3 ** 2;     // 9
// console.log(a5);
// a6 = 3 % 2;     // 1 (3 ຫານ 2 ເຫຼືອເສດ 1)
// console.log(a6);

// * Level 2:
// x = 5;
// x = x + 1;      // 6
// x++;
// x--;
// x = x + 5;      // 10
// x += 5;
// x -= 5;
// console.log(x);

// * Level 3:
// let x = 7;
// let y = 5;

// let a1 = x > y;     // true
// let a2 = x >= y;     // true
// console.log(a1, a2);

// let a3 = x < y;     // false
// let a4 = x <= y;    // false
// console.log(a3, a4);

// let a5 = x === y;   // false
// let a6 = x !== y;   // true
// console.log(a5, a6);

// * Level 4:
// let p = true;
// let q = false;

// let a1 = p && q;    // false
// console.log(a1);
// let a2 = p || q;    // true
// console.log(a2);
// let a3 = !p;        // false (ປ່ຽນຂົ້ວຈາກ true -> false & false -> true)
// console.log(a3);

// * <====== Lesson 6: Condition ======>
// let score = 69;

// if (score >= 80) {
//     console.log('Grade A');
// }
// else if (score >= 70) {
//     console.log('Grade B');
// }
// else {
//     console.log('Grade F');
// }

// * <====== Lesson 7: Loops ======>
// for (let i = 1; i <= 12; i++) {
//     if(i % 2 === 0) {
//         continue;
//     }
//     if (i % 10 === 0) {
//         break;
//     }
//     let answer = i ** 2;
//     console.log(answer);
// }

// * <====== Lesson 8: Function ======>
// function getPyramidArea(length, width, height) {
// 	let baseArea = length * width;
// 	let pyramidVolume = (1 / 3) * baseArea * height;
// 	return pyramidVolume;
// 	// console.log(pyramidVolume);
// }
// let area1 = getPyramidArea(2, 2, 3);
// let area2 = getPyramidArea(4, 4, 3);

// console.log('Area 1 = ' + area1 + ', Area 2 = ' + area2);

// * <====== Lesson 9: HTML Controls ======>
// let content2 = document.getElementById('content-2');
// let textHtml = '<b>ຄົນຫຼຸ້ນປູ່ເຂົາຮູ້ວ່າຄົນຢູ່ພາກອີສານ ລ້ວນແຕ່ເປັນລູກເປັນຫຼານຂອງປູ່ຈັນຂອງລາວທັງສິ້ນ</b><br>';
// textHtml += '<i>ເຊື້ອສາຍລາຍລ່ອງແບ່ງເປັນສອງປ່ອງທຳມາຫາກິນ ໂຄລາດວຽງຈັນທານິນລ້ວນແຕ່ເປັນຖິ່ນລູກຫຼານປູ່ຈັນ</i>'
// content2.innerHTML = textHtml;

// * <====== Lesson 10: HTML Events ======>
// let discountButton = document.getElementById('discount-button');
// let message = document.getElementById('message');

// function showMsg() {
// 	message.innerHTML = 'ເມິດເວລາແລ້ວ ທ່ານມາຊ້າໄປ';
// }

// discountButton.addEventListener('click', showMsg);

// * <====== Exercise ======>
let numberInput = document.getElementById('number-input');
let runButton = document.getElementById('run-button');
let output = document.getElementById('output');

function printMultiply() {
	let number = Number(numberInput.value);
	let outputHtml = '';

	if(number === 0) {
		output.innerHTML = 'ຢາກບອກວ່າເສຍໃຈ (ມັນບໍ່ມີ) ຮື່! ຮື່! ຮື່! ຮ່າ! ຮ່າ! ຮ່າ!';
		return;
	}

	for(let i = 1; i <= 12; i++) {
		outputHtml += '<p>';
		outputHtml += number + ' x ' + i + ' = ' + (number * i);
		outputHtml += '</p>';
	}

	output.innerHTML = outputHtml;
}

runButton.addEventListener('click', printMultiply);