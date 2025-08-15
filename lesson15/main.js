// * DOM Form (Change) Event - Exp 1 
// let answers = document.querySelectorAll('.answer');
// let errorMsg = document.querySelector('.error-msg');

// function checkAnswer() {
//     let tooLong = false;
//     answers.forEach((answer) => {
//         if (answer.value.length > 20) {
//             tooLong = true;
//         }
//     })
//     if (tooLong) {
//         errorMsg.style.display = 'block';
//     } else {
//         errorMsg.style.display = 'none';
//     }
// }

// answers.forEach((answer) => {
//     answer.addEventListener('change', checkAnswer);
// })

// * DOM Form (Input) Event - Exp 2
// let answers = document.querySelectorAll('.answer');
// let errorMsg = document.querySelector('.error-msg');

// function checkAnswer() {
//     let tooLong = false;
//     answers.forEach((answer) => {
//         if (answer.value.length > 20) {
//             tooLong = true;
//         }
//     })
//     if (tooLong) {
//         errorMsg.style.display = 'block';
//     } else {
//         errorMsg.style.display = 'none';
//     }
// }

// answers.forEach((answer) => {
//     answer.addEventListener('input', checkAnswer);
// })

// * DOM Form Event - Exp 3
let answers = document.querySelectorAll('.answer');
let errorMsg = document.querySelector('.error-msg');
let answerForm = document.querySelector('.answer-form');

function checkAnswer(e) {
    let tooLong = false;
    answers.forEach((answer) => {
        if (answer.value.length > 20) {
            tooLong = true;
        }
    })
    if (tooLong) {
        errorMsg.style.display = 'block';
        e.preventDefault();
    }
}

answerForm.addEventListener('submit', checkAnswer);