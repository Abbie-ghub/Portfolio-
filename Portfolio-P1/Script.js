const hamburger=document.querySelector(".hamburger");
const menu_bar=document.querySelector(".navbar-menu .menu-bar");
hamburger.addEventListener("click",()=>{
    menu_bar.classList.toggle("show")
}); //when clicked on hamburger menu appears & disappears when clicked again
   