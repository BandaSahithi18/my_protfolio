const words = [
    "AI/ML Enthusiast",
    "Data Scientist",
    "Python Developer",
    "CSE Student"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
    currentWord = words[i];

    if (isDeleting) {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j--);
    } else {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j++);
    }

    if (!isDeleting && j === currentWord.length + 1) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}
type();

document.getElementById("theme-toggle")
.addEventListener("click", () => {
    document.body.classList.toggle("light");
});