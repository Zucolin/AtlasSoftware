

const whatsappNumber = "5518996357884";

const whatsappMessage =
    "Olá! gostaria de saber mais sobre os serviços e soluções oferecidos para minha empresa.";


// ========================================
// BOTÃO DO WHATSAPP
// ========================================

const whatsappButton = document.getElementById("whatsappButton");

whatsappButton.href =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

whatsappButton.target = "_blank";
whatsappButton.rel = "noopener noreferrer";
const whatsappButton = document.getElementById("whatsappButton");

whatsappButton.addEventListener("click", function (event) {

    event.preventDefault();

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank", "noopener,noreferrer");

});

// ========================================
// MENU PARA CELULARES
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    if (navigation.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }
});


// Fecha o menu ao clicar em um dos links

const navigationLinks = document.querySelectorAll(".navigation a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// ========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();
