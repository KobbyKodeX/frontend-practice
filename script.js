const hamburger = document.getElementById("hamburger")
const mobMenu = document.getElementById("mob-menu")
const closeBtn = document.getElementById("closeBtn")
const nav = document.querySelector("nav")


hamburger.addEventListener('click', () => {
    mobMenu.classList.add('active');
})
closeBtn.addEventListener('click', () => {
    mobMenu.classList.remove('active');
})

//Nav background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        nav.classList.add('scrolled')
    } else {
        nav.classList.remove('scrolled')
    }
})


const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {threshold: 0.3});

document.querySelectorAll(".gallery-img").forEach(el => {
    observer.observe(el);
})
document.querySelectorAll(".card").forEach(el => {
    observer.observe(el);
});

function triggerAlert() {
    alert("Page will be uploaded soon. Thank you!")
};