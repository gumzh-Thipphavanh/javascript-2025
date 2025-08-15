// Normal function
function welcome1() {
    console.log("Welcome 1 - Normal Function");
}

// Arrow function
let welcome2 = () => {
    console.log("Welcome 2 - Arrow Function");
}

// Call function 
welcome1();
welcome2();

// ================================================
// ==== How to 1 ====
let btnAction1 = document.getElementById('btn-action-1');

btnAction1.addEventListener('click', function(){
    console.log("Welcome to action button model 1 (Normal function)");
})

// ==== How to 2 ====
let btnAction2 = document.getElementById('btn-action-2');

btnAction2.addEventListener('click', () => {
    console.log("Welcome to action button model 2 (Arrow function)");
})