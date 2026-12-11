let tablinks = document.querySelectorAll(".tab-link");
let tabcontents = document.querySelectorAll(".tab-contents");

function opentab(name){
    for(tablink of tablinks){
        tablink.classList.remove("active-link");
    }
    for(tabcontent of tabcontents){
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(name).classList.add("active-tab");
}
let service = document.querySelector("#service");

service.addEventListener("click" , function(){
    alert("services section are empty! (Try Again)");
})

let open = document.querySelector(".fa-bars");
let close = document.querySelector(".fa-xmark");
let sidebar = document.getElementById("side-menu")
console.log(sidebar.style)
open.addEventListener("click" , openmenu );
close.addEventListener("click" , closemenu );

function openmenu(){
    sidebar.style.right = "0";
}
function closemenu(){
    sidebar.style.right = "-200px";
}