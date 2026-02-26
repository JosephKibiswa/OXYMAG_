/* =====================================================
   OXYMAG – SCRIPT PRINCIPAL
   Dynamisation du site
   ===================================================== */


/* =====================================================
   1. ANIMATION AU SCROLL (sections, services, magazines)
   ===================================================== */

const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);



/* =====================================================
   2. OUVERTURE / FERMETURE DES TYPES DE MAGAZINES
   (Culture, Mode, Business…)
   ===================================================== */

const categories = document.querySelectorAll('.magazine-category h3');

categories.forEach(title => {
    title.addEventListener('click', () => {
        const list = title.nextElementSibling;

        if (list.style.display === "block") {
            list.style.display = "none";
        } else {
            list.style.display = "block";
        }
    });
});



/* =====================================================
   3. RECHERCHE DE MAGAZINES (PDF)
   ===================================================== */

function searchMagazines() {
    const input = document.getElementById("searchMagazines");
    if (!input) return;

    const filter = input.value.toLowerCase();
    const categories = document.querySelectorAll(".magazine-category");

    categories.forEach(category => {
        const items = category.querySelectorAll("li");
        let found = false;

        items.forEach(item => {
            const text = item.innerText.toLowerCase();
            if (text.includes(filter)) {
                item.style.display = "block";
                found = true;
            } else {
                item.style.display = "none";
            }
        });

        category.style.display = found ? "block" : "none";
    });
}



/* =====================================================
   4. COMPTEUR DYNAMIQUE (optionnel – crédibilité)
   ===================================================== */

function animateCounter(id, start, end, duration) {
    const element = document.getElementById(id);
    if (!element) return;

    let current = start;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.innerText = end;
            clearInterval(timer);
        } else {
            element.innerText = Math.floor(current);
        }
    }, 20);
}

window.addEventListener("load", () => {
    animateCounter("countMagazines", 0, 12, 1500);
    animateCounter("countCategories", 0, 4, 1200);
    animateCounter("countReaders", 0, 1200, 1800);
});



/* =====================================================
   5. OUVERTURE DES PDF DANS UN NOUVEL ONGLET
   (sécurité & compatibilité)
   ===================================================== */

const pdfLinks = document.querySelectorAll('a[href$=".pdf"]');

pdfLinks.forEach(link => {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
});



/* =====================================================
   6. MESSAGE CONSOLE (debug & signature)
   ===================================================== */

console.log("OxyMag – Magazine & Digital Agency | Script chargé avec succès 🚀");

