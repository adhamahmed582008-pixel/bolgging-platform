/*
const is a unchangeable value 
document so it look inside entire html page 
addEventListener adds event to something so event is click so it do a function 
function(
classlist.add adds new class to the item inside html 
settimeout => gives a timer for event (
function() is what i want and 500 is the time but in msec
after time is done it add a new class 
)
)
*/
const curtain = document.getElementById("curtain");
const string = document.getElementById("string");
string.addEventListener("click", function () {
    string.classList.add("pulled");
    curtain.classList.add("open");
    setTimeout(function () {
        string.classList.add("hidden");
    }, 500);
    setTimeout(function () {
        curtain.classList.add("hidden");
    }, 1500);
})
/*
querySelector gets first element that apply to css selector  
nav-links has a class called a nav-links and glowing_glorp is inside it and has a class called glowing_glorp so i target it 
querySelectorAll target every item that match the selector 
trace it it enters navbar from nav-links select li and not() gives exception to what is inside 
sectionIds is an array that contains ids so you know which section during scrolling
*/
const glowing_glorp = document.querySelector(".nav-links .glowing_glorp");
const navItems = document.querySelectorAll(".nav-links li:not(.glowing_glorp)");
const sectionIds = ["hero", "latest-blogs", "why-Fcds-experience"];
/*
a function take list as a parameter so light goes to it 
look for a by querySelector 
`${}` is called template literal 
.style.di = `${li.offset.di}px` style target css file di is the thing i want to get (offSetLeft) get the distance between it and its parent measured in px
width return with its content padding and border 
*/ 
function moveglowing_glorp(li) {
    const a = li.querySelector("a");
    glowing_glorp.style.left = `${li.offsetLeft}px`;
    glowing_glorp.style.top = `${li.offsetTop}px`;
    glowing_glorp.style.width = `${a.offsetWidth}px`;
    glowing_glorp.style.height = `${a.offsetHeight}px`;
}
/*
function knows which item has a class active 
querySelector target first link inside nav-links that has a class called active .parentElement return the found element to its parent as i need th li not the link inside 
*/
function activeItem() {
    return document.querySelector(".nav-links a.active").parentElement;
}
/*
a function for updating navbar
*/
function updateActiveNav() {
    
    let currentId = "hero";
    sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) currentId = id;
    });
/*
classList.toggle adds or removes class according to condition 
a.getAttribute("href") get herf inside a 
then compare with current id 
if true add class active else remove class active
moveglowing_glorp(activeItem()) active the moving light by sending the result 
*/
    navItems.forEach((li) => {
        const a = li.querySelector("a");
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
    moveglowing_glorp(activeItem());
}
/*
to move light with mouse 
i go over all navbar links then add event mouseenter so when mouse enter the area of navbar it can move the light
mouseleave let the light stay at the active place 
*/ 
navItems.forEach((li) => {
    li.addEventListener("mouseenter", () => moveglowing_glorp(li));
    li.addEventListener("mouseleave", () => moveglowing_glorp(activeItem()));
});


