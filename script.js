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
/* curtains is a creativity bonus */ 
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
    classList.button adds or removes class according to condition 
    a.getAttribute("href") get herf inside a 
    then compare with current id 
    if true add class active else remove class active
    moveglowing_glorp(activeItem()) active the moving light by sending the result 
    */
    navItems.forEach((li) => {
        const a = li.querySelector("a");
        a.classList.theme_Button("active", a.getAttribute("href") === `#${currentId}`);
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
// making the upper progressbar 
// get the progressbar by id 
const progressbar = document.getElementById("progressbar");
// add an event for the whole page that target the scrolling 
window.addEventListener("scroll", function () {
    // subtract whole pageHeight - webpageHeight 
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    // record the height the user move inside page  
    const scrollPosition = window.scrollY;
    // i want to know where user reached in the page in %   
    const scrollPercentage = (scrollPosition / scrollHeight) * 100;
    // style control css using js so color moves when % change 
    progressbar.style.width = `${scrollPercentage}%`
})
// back to top button 
const BackToTop = document.getElementById("back-to-top");
// add event so it appears and disappears 
window.addEventListener("scroll", function () {
    // 300 measured in pixel (px)
    if (window.scrollY > 300) {
        // add class called show so button appears 
        BackToTop.classList.add("show")
    } else {
        // remove class called show so button disappear  
        BackToTop.classList.remove("show")
    }
});
// add event so when i click on it it returns me back to the top  
BackToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})
/* light and dark button (bonus) */ 
// get item by its id 
const themeButton = document.getElementById("theme_button");

// localStorage save the change on user device only 
//get item gets the value inside the string 
// it is used as a key to store and get back the value from localstorage  
const savedTheme = localStorage.getItem("theme");

// target the body then classes inside 
// toggle add or remove classes
// the class that i am looking for is light-mode 
// check if saved value === light 
// apply light-mode
// remove light-mode
document.body.classList.toggle("light-mode", savedTheme === "light");
// add event occur when clicking 
themeButton.addEventListener("click", function () {

// each click change the page theme 
// as it look if class light-mode is found remove it 
// if not add it 
    document.body.classList.toggle("light-mode");

// contains check if it contains class or no 
// found === true
// no === false 
    const isLight = document.body.classList.contains("light-mode");
// setItem store value inside localstorage 
// if value === true store light
// false store dark 
    if(isLight === true ){
        localStorage.setItem("theme","light")
    }else{
        localStorage.setItem("theme","dark")
    }


});
/*
get element by id get the elemet with this id from html new data().gethours() get the current hour from 0 to 23
text content is the text inside the element
*/
const greeting = document.getElementById("dynamic-greeting");
const currentHour = new Date().getHours();
if(greeting){
    if (currentHour < 12) {
        greeting.textContent = "Good Morning, developer!";
    } else if (currentHour < 18) {
        greeting.textContent = "Good Afternoon, developer!";
    } else {
        greeting.textContent = "Good Evening, developer!";
    }
}
/*
setinterval repeats a function every set number of slice of time (0,index) takes part  ot the text from start to 
index stops the time when  text finish
*/
const typingElement = document.getElementById("typing-text");
if (typingElement) {
    const text = typingElement.textContent.trim();
    let index = 0;
    typingElement.textContent = "";
    const time = setInterval(function() {
        if (index < text.length) {
            typingElement.textContent += text[index];
            index++;
        } else {
            clearInterval(time);
        }
    }, 100); // Adjust the speed of typing by changing the interval time
}
/*code box copy button*/
const copyButton = document.getElementById("copy-button");
const codesnippet = document.getElementById("code-snippet");
if (copyButton && codesnippet) {
    copyButton.addEventListener("click", function () {
        const codeText = codesnippet.textContent;
        navigator.clipboard.writeText(codeText)
        copyButton.textContent = "Copied!";
        setTimeout(function () {
            copyButton.textContent = "Copy";
        }, 2000);
    });
}

