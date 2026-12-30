(function () {
    const cue = document.querySelector(".scroll-cue");
    if (!cue) return;
    const hero = document.querySelector(".hero");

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
