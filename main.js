"use strict";
const openIcon = document.querySelector(".menu-icon");
const closeIcon = document.querySelector(".close-menu-icon");
const menuList = document.querySelector(".menu-list");
const overlay = document.querySelector(".overlay");

function closeMenu() {
  menuList.classList.toggle("hidden");
  overlay.classList.toggle("hidden");
}
openIcon.addEventListener("click", closeMenu);
closeIcon.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
