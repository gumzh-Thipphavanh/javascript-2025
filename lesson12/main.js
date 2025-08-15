// JavaScript DOM
// let message = document.querySelector('.message');
// message.style.color = 'red';
// message.style.backgroundColor = 'black';
// message.style.fontSize = '20px';

// JavsScript DOM Toggle Button
let message = document.querySelector('.message');
let spoilButton = document.querySelector('.spoil-button');

spoilButton.addEventListener('click', () => {
    // Show/Hidden Message
    if(message.style.display === 'none') {
        message.style.display = 'block';
    } else {
        message.style.display = 'none';
    }
})