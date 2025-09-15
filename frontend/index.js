const menuBtn = document.querySelector(".menu-Btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", ()=> {
    nav.classList.toggle("hidden")
})

console.log(menuBtn);
console.log(nav);

