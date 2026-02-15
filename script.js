const roles = ["Frontend разработчик", "UI дизайнер", "Студент"];
let i = 0;
let j = 0;
let currentRole = "";
let isDeleting = false;
const typing = document.getElementById("typing");

function typeEffect() {
    currentRole = roles[i];
    if (!isDeleting) {
        typing.textContent = currentRole.substring(0, j++);
        if (j > currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000);
            return;
        }
    } else {
        typing.textContent = currentRole.substring(0, j--);
        if (j === 0) {
            isDeleting = false;
            i = (i + 1) % roles.length;
        }
    }
    setTimeout(typeEffect, 100);
}

typeEffect();

function scrollToContacts() {
    document.getElementById("contacts").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formMessage").textContent = "Сообщение отправлено!";
});
