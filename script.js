const hamburger =
    document.querySelector(".hamburger");

const navLinks =
    document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if (window.scrollY > 100) {
        navbar.style.background = "#ffffff";
        navbar.style.boxShadow =
            "0 2px 20px rgba(0,0,0,.15)";
    }
    

});
