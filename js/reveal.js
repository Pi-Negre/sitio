const revealElements = [...document.querySelectorAll(".reveal")];
const reduceRevealMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceRevealMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("visible"));
} else if (revealElements.length) {
    document.documentElement.classList.add("js-enabled");

    revealElements.forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("visible", entry.isIntersecting);
        });
    }, {
        threshold: 0.08,
        rootMargin: "0px 0px -6% 0px"
    });

    revealElements.forEach((element) => revealObserver.observe(element));
}
