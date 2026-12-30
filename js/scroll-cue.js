(function () {
    const cue = document.querySelector(".scroll-cue");
    if (!cue) return;
    const hero = document.querySelector(".hero");

    cue.addEventListener("click", () => {
        const start = window.scrollY;
        const distance = 300;
        const duration = 1500;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.scrollTo(0, start + distance);
            return;
        }

        const startedAt = performance.now();
        const animate = (now) => {
            const progress = Math.min((now - startedAt) / duration, 1);
            window.scrollTo(0, start + distance * progress);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    });

    const update = () => {
        const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
        cue.classList.toggle("is-hidden", atBottom);
        cue.classList.toggle("menu-open", Boolean(document.querySelector(".mobile-nav[open]")));
        if (hero) {
            const heroBounds = hero.getBoundingClientRect();
            const cueY = window.innerHeight - cue.getBoundingClientRect().height - 18;
            cue.classList.toggle("on-hero", heroBounds.top <= cueY && heroBounds.bottom >= cueY);
        }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    document.querySelectorAll(".mobile-nav").forEach((menu) => menu.addEventListener("toggle", update));
    update();
})();
