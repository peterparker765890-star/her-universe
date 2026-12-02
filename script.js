document.addEventListener('DOMContentLoaded', () => {

    // INTRO SCREEN

    const intro = document.getElementById('intro');
    const enter = document.getElementById('enter');

    const dismissIntro = () => {
        intro?.classList.add('hide');
        sessionStorage.setItem('hu-entered', '1');
    };

    if (sessionStorage.getItem('hu-entered')) {
        intro?.classList.add('hide');
    }

    enter?.addEventListener('click', dismissIntro);

    // Automatically close intro after 6.5 seconds
    setTimeout(() => {
        intro?.classList.add('hide');
    }, 6500);


    // FLOATING STARS

    const layer = document.getElementById('stars');

    if (layer) {

        const count = innerWidth < 600 ? 45 : 85;

        for (let i = 0; i < count; i++) {

            const star = document.createElement('i');

            star.className = 'star';

            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';

            star.style.setProperty(
                '--d',
                (2.5 + Math.random() * 4) + 's'
            );

            star.style.animationDelay =
                Math.random() * 4 + 's';

            layer.appendChild(star);
        }
    }


    // SCROLL REVEAL ANIMATION

    const elements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('visible');

                        observer.unobserve(entry.target);
                    }

                });

            },
            { threshold: 0.12 }
        );

        elements.forEach(element => {
            observer.observe(element);
        });

    } else {

        elements.forEach(element => {
            element.classList.add('visible');
        });

    }


    // NAVBAR EFFECT

    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {

        navbar?.classList.toggle(
            'scrolled',
            window.scrollY > 30
        );

    }, { passive: true });


    // MOBILE MENU

    const nav = document.getElementById('nav');
    const menu = document.getElementById('menu');

    menu?.addEventListener('click', () => {

        const open = nav.classList.toggle('open');

        menu.textContent = open ? '×' : '☰';

        menu.setAttribute(
            'aria-expanded',
            String(open)
        );

    });

    nav?.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            nav.classList.remove('open');

            menu.textContent = '☰';

        });

    });


    // ACTIVE NAVIGATION

    if ('IntersectionObserver' in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        document.querySelectorAll('nav a')
                            .forEach(link => {

                                link.classList.toggle(
                                    'active',
                                    link.hash === '#' + entry.target.id
                                );

                            });

                    }

                });

            },
            {
                rootMargin: '-35% 0px -55% 0px'
            }
        );

        document.querySelectorAll('main section[id]')
            .forEach(section => {
                sectionObserver.observe(section);
            });

    }


    // INTERACTIVE LETTER

    const envelope = document.getElementById('envelope');
    const paper = document.getElementById('paper');

    envelope?.addEventListener('click', () => {

        const open = envelope.classList.toggle('open');

        envelope.setAttribute(
            'aria-expanded',
            String(open)
        );

        envelope.querySelector('.tap').textContent =
            open ? 'LETTER OPENED' : 'TAP TO OPEN';

        paper.hidden = !open;

    });


    // OPTIONAL BACKGROUND MUSIC

    const audio = document.getElementById('audio');
    const musicButton = document.getElementById('music');

    musicButton?.addEventListener('click', async () => {

        if (audio.paused) {

            try {

                await audio.play();

                musicButton.innerHTML =
                    '♫ <b>Music on</b>';

            } catch {

                musicButton.innerHTML =
                    '♫ <b>Add music.mp3</b>';

            }

        } else {

            audio.pause();

            musicButton.innerHTML =
                '♫ <b>Music off</b>';

        }

    });


    console.log('HER UNIVERSE ✦ READY');

});