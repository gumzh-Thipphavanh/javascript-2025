// * DOM Mouse Event (click, mouseover) 1 image
// let thumbnailImage = document.querySelector('.thumbnail-image');
// let bigImage = document.querySelector('.big-image');

// function changeImage() {
//     bigImage.src = thumbnailImages.src;
// }

// thumbnailImages.addEventListener('click', changeImage);
// thumbnailImages.addEventListener('mouseover', changeImage);

// ==============================================
// thumbnailImage.addEventListener('click', () => {
//     bigImage.src = thumbnailImage.src;
// })

// thumbnailImage.addEventListener('mouseover', () => {
//     bigImage.src = thumbnailImage.src;
// })

// * DOM Mouse Event (mouseover) is changed each images
// let thumbnailImages = document.querySelectorAll('.thumbnail-image');
// let bigImage = document.querySelector('.big-image');

// function changeImage(event) {
//     bigImage.src = event.target.src;
// }

// thumbnailImages.forEach((thumbnail) => {
//     thumbnail.addEventListener('mouseover', changeImage)
// })

// * DOM Mouse Event (mouseover & mouseout) is changed each images
let thumbnailImages = document.querySelectorAll('.thumbnail-image');
let bigImage = document.querySelector('.big-image');

function changeImage(event) {
    bigImage.src = event.target.src;
}

function removeImage() {
    bigImage.src = '';
}

thumbnailImages.forEach((thumbnail) => {
    thumbnail.addEventListener('mouseout', removeImage)
    thumbnail.addEventListener('mouseover', changeImage)
})