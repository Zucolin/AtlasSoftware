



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
