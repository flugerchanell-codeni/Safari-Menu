function getLang(){
return localStorage.getItem("lang") || "en";
}

function setLang(lang){
localStorage.setItem("lang", lang);
applyLang();
closeLangDropdown();
}

function applyLang(){
let lang = getLang();
document.documentElement.lang = lang;

document.querySelectorAll("[data-ru][data-en]").forEach(el => {
el.innerText = lang === "en" ? el.dataset.en : el.dataset.ru;
});

let currentLang = document.getElementById("currentLang");
if(currentLang){
currentLang.innerText = lang.toUpperCase();
}
}

function toggleLang(){
let drop = document.getElementById("langDropdown");
if(drop){
drop.style.display = drop.style.display === "block" ? "none" : "block";
}
}

function closeLangDropdown(){
let drop = document.getElementById("langDropdown");
if(drop){
drop.style.display = "none";
}
}

document.addEventListener("click", function(e){
let langTop = document.querySelector(".langTop");
if(langTop && !langTop.contains(e.target)){
closeLangDropdown();
}
});

document.addEventListener("DOMContentLoaded", applyLang);
