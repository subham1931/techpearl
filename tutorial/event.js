const green = document.querySelector(".green");
const red = document.querySelector(".red");
const blue = document.querySelector(".blue");

document.body.addEventListener('click', (e) => {
    console.log('body');
},{capture:true})

green.addEventListener("click", (e) => {
    console.log("green");
},{capture:true});

red.addEventListener("click", (e) => {
    // e.stopPropagation();
    console.log("red");
},{capture:true});

blue.addEventListener("click", (e) => {
    // e.stopPropagation();
    console.log("blue");
},{capture:true});
