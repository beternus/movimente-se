
// MOVIMENTE-SE! - JAVASCRIPT

// MENU PARA CELULARES

const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", function () {

        const aberto = menu.classList.toggle("ativo");

        menuToggle.setAttribute("aria-expanded", aberto);

        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

        menuToggle.textContent = aberto ? "✕" : "☰";

    });

    // Fecha o menu depois de clicar em um link

    const links = menu.querySelectorAll("a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            menu.classList.remove("ativo");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

// MENSAGEM NO CONSOLE

console.log("Bem-vindo ao site Movimente-se!");

console.log("Saúde, movimento e qualidade de vida!");
