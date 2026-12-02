/* =========================================
   HER UNIVERSE
   A Story Written in Stars
   Cinematic JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. FLOATING STAR PARTICLES
    // =====================================

    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        const particleCount = window.innerWidth < 768 ? 30 : 65;

        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("span");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";

            const size = Math.random() * 3 + 1;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particle.style.animationDuration =
                Math.random() * 7 + 5 + "s";

            particle.style.animationDelay =
                Math.random() * 5 + "s";

            particleContainer.appendChild(particle);
        }
    }


    // =====================================
    // 2. SMOOTH NAVIGATION
    // =====================================

    const navigationLinks = document.querySelectorAll(
        '.nav-links a, .logo, .primary-btn'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // =====================================
    // 3. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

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

        revealObserver.observe(element);

    });


    // =====================================
    // 4. ACTIVE NAVIGATION HIGHLIGHT
    // =====================================

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".nav-links a"
    );

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("active");

                        }

                    });

                }

            });

        },
        {
            threshold: 0.45
        }
    );

    sections.forEach(section => {

        sectionObserver.observe(section);

    });


    // =====================================
    // 5. INTERACTIVE CLICK SPARKLES
    // =====================================

    document.addEventListener("click", event => {

        const sparkle = document.createElement("span");

        sparkle.textContent = "✦";

        sparkle.style.position = "fixed";
        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";

        sparkle.style.color = "#d6baff";
        sparkle.style.fontSize = "18px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.zIndex = "9999";

        sparkle.style.transform = "translate(-50%, -50%)";

        sparkle.style.transition =
            "all 0.8s ease";

        document.body.appendChild(sparkle);

        requestAnimationFrame(() => {

            sparkle.style.opacity = "0";
            sparkle.style.transform =
                "translate(-50%, -45px) scale(1.8)";

        });

        setTimeout(() => {

            sparkle.remove();

        }, 850);

    });


    // =====================================
    // 6. SHOOTING STARS
    // =====================================

    function createShootingStar() {

        const star = document.createElement("div");

        star.style.position = "fixed";
        star.style.top = Math.random() * 45 + "%";
        star.style.left = Math.random() * 100 + "%";

        star.style.width = "90px";
        star.style.height = "2px";

        star.style.background =
            "linear-gradient(90deg, transparent, #d6baff)";

        star.style.boxShadow =
            "0 0 12px #b77aff";

        star.style.transform = "rotate(-35deg)";
        star.style.pointerEvents = "none";
        star.style.zIndex = "1";

        star.style.animation =
            "shootingStar 1.2s linear forwards";

        document.body.appendChild(star);

        setTimeout(() => {

            star.remove();

        }, 1300);

    }

    setInterval(() => {

        if (document.hidden) return;

        createShootingStar();

    }, 7000);


    // =====================================
    // 7. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(9, 6, 20, 0.95)";

        } else {

            navbar.style.background =
                "rgba(9, 6, 20, 0.78)";

        }

    });


    // =====================================
    // 8. IMAGE FADE-IN
    // =====================================

    const images = document.querySelectorAll("img");

    images.forEach(img => {

        if (img.complete) {

            img.classList.add("image-loaded");

        } else {

            img.addEventListener("load", () => {

                img.classList.add("image-loaded");

            });

        }

    });


    console.log(
        "✦ HER UNIVERSE is ready. A Story Written in Stars."
    );

});