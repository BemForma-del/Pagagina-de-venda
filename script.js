// Atualiza automaticamente o ano do rodapé
document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================================
// REVELAÇÃO DOS ELEMENTOS AO ROLAR A PÁGINA
// =====================================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("in-view");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealItems.forEach(function(item) {
        revealObserver.observe(item);
    });

} else {

    // Navegador sem suporte: mostra tudo direto
    revealItems.forEach(function(item) {
        item.classList.add("in-view");
    });

}


// =====================================================
// BARRA FIXA DE COMPRA (MOBILE)
// =====================================================

const stickyBuy = document.getElementById("stickyBuy");
const offerSection = document.getElementById("comprar");

if (stickyBuy && offerSection && "IntersectionObserver" in window) {

    const offerObserver = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                // Mostra a barra só quando a oferta
                // principal ainda não está visível
                if (entry.isIntersecting) {
                    stickyBuy.classList.remove("show");
                } else if (window.scrollY > 400) {
                    stickyBuy.classList.add("show");
                }

            });

        },
        {
            threshold: 0.2
        }
    );

    offerObserver.observe(offerSection);

}


// =====================================================
// LINK DE CHECKOUT
// =====================================================

// Depois que cadastrar seu produto na Kiwify,
// substitua o link no index.html:
//
// https://SEU-LINK-DE-CHECKOUT-AQUI
//
// Exemplo:
//
// https://pay.kiwify.com.br/SEU-CHECKOUT


const checkoutLinks = document.querySelectorAll(
    'a[href*="SEU-LINK-DE-CHECKOUT-AQUI"]'
);


checkoutLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        alert(
            "O link de checkout ainda não foi configurado. " +
            "Depois de cadastrar o produto na Kiwify, " +
            "coloque o link do checkout no index.html."
        );

    });

});


// =====================================================
// ANIMAÇÃO SUAVE AO CLICAR NOS LINKS
// =====================================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const destino =
            document.querySelector(this.getAttribute("href"));

        if (destino) {

            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});