function showProject(projectName){

    alert(projectName + " project details opened successfully!");
}

// Navbar Background Change on Scroll
window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".custom-navbar");

    if(window.scrollY > 50){
        navbar.style.background = "#020617";
        navbar.style.transition = "0.4s";
    }
    else{
        navbar.style.background = "#0d1117";
    }
});

// Contact Form Submit
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();
});