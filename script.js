// ================= NAVBAR BACKGROUND =================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".custom-navbar");

    if(window.scrollY > 50){
        navbar.style.background = "#020617";
        navbar.style.transition = "0.4s";
    }
    else{
        navbar.style.background = "#0d1117";
    }
});

// ================= CONTACT FORM =================

const form = document.querySelector(".contact-form");

if(form){

    form.addEventListener("submit", (e) => {

        e.preventDefault();

    Swal.fire({
        icon:'success',
        title:'Message Sent!',
        text:'Thank you for contacting me.'
});

        form.reset();
    });
}

// ================= TYPING EFFECT =================

const texts = [
    "BCA Student",
    "Front-End Developer",
    "Python Programmer",
    "Aspiring ML Engineer"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect(){

    const typingElement = document.getElementById("typing");

    if(!typingElement) return;

    if(charIndex < texts[textIndex].length){

        typingElement.textContent += texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else{

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect(){

    const typingElement = document.getElementById("typing");

    if(charIndex > 0){

        typingElement.textContent =
        texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }
    else{

        textIndex++;

        if(textIndex >= texts.length){
            textIndex = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});

// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href").includes(current)){
            link.classList.add("active");
        }
    });
});

// ================= SCROLL TO TOP =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// ================= REVEAL ANIMATION =================

const revealElements =
document.querySelectorAll(
".skill-card, .project-card, .certificate-card, .achievement-box"
);

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "all 0.6s ease";
});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

particlesJS("particles-js", {

    particles: {

        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#38bdf8"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5,
            random: true
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#38bdf8",
            opacity: 0.3,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out"
        }
    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            }
        },

        modes: {

            grab: {
                distance: 180,
                line_linked: {
                    opacity: 1
                }
            },

            push: {
                particles_nb: 4
            }
        }
    },

    retina_detect: true
});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});