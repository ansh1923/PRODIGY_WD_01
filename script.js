window.addEventListener("scroll", function(){
var nav = document.getElementById("navbar");

if(window.scrollY > 500){
nav.classList.add("scrolled");
}else{
nav.classList.remove("scrolled");
}
});