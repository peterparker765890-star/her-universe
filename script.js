/* =================================
   HER UNIVERSE
   Interactive JavaScript
================================= */


/* 1. FLOATING MAGICAL PARTICLES */

function createParticle() {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.innerHTML =
        Math.random() > 0.5 ? "✦" : "✧";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.fontSize =
        (10 + Math.random() * 15) + "px";

    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 13000);

}

setInterval(createParticle, 500);


/* 2. SMOOTH NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* 3. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(
    ".card, .memory, .heading, .label, blockquote"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* 4. ACTIVE NAVIGATION */

const pageSections = document.querySelectorAll(
    "section[id]"
);

const navLinks = document.querySelectorAll(
    "nav a"
);

window.addEventListener("scroll", () => {

    let currentSection = "";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* 5. CINEMATIC STAR EFFECT */

const star = document.querySelector(".final .star");

if (star) {

    star.addEventListener("click", () => {

        star.style.transform = "scale(1.5) rotate(180deg)";

        star.style.transition = "1s";

        setTimeout(() => {

            star.style.transform =
                "scale(1) rotate(0deg)";

        }, 1000);

    });

}


/* 6. CONSOLE MESSAGE */

console.log(
    "%c HER UNIVERSE ",
    "background:#35134f;color:#e5c9ff;font-size:22px;padding:12px;"
);

console.log(
    "A story written in stars. ✧"
);