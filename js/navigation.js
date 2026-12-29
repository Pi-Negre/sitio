document.querySelectorAll(".mobile-nav").forEach((menu) => {
    const summary = menu.querySelector("summary");

    menu.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.open = false;
        });
    });

    document.addEventListener("pointerdown", (event) => {
        if (menu.open && !menu.contains(event.target)) {
            menu.open = false;
        }
    });

    menu.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
            menu.open = false;
            summary.focus();
        }
    });
});
