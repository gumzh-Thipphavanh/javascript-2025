// * JavaScript DOM add-remove class
// let message = document.querySelector('.message');
// message.classList.add('orange-box');
// message.classList.remove('green-box');
// message.classList.replace('orange-box','green-box');

// * JavaScript DOM Change Theme
let body = document.body;
let themeButton = document.querySelector('.theme-button');

themeButton.addEventListener('click', () => {
    // Change theme
    body.classList.toggle('dark-theme');
})
