document.querySelectorAll(".mobile-nav").forEach((menu) => {
    const summary = menu.querySelector("summary");
    const closeButton = menu.querySelector(".mobile-menu-close");
    const backdrop = menu.querySelector(".mobile-menu-backdrop");
    const panel = menu.querySelector(".nav-links");

    const animateMenu = (isOpen) => {
        const animatedElements = [panel, backdrop].filter(Boolean);
        animatedElements.forEach((element) => {
            element.getAnimations().forEach((animation) => animation.cancel());
        });

        if (!isOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        panel?.animate(
            [
                { opacity: 0, transform: "translateX(105%)" },
                { opacity: 1, transform: "translateX(0)" }
            ],
            { duration: 380, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
        );
        backdrop?.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            { duration: 320, easing: "ease-out", fill: "both" }
        );
    };

    closeButton?.addEventListener("click", () => {
        menu.open = false;
        summary.focus();
    });

    backdrop?.addEventListener("click", () => {
        menu.open = false;
        summary.focus();
    });

    menu.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            menu.open = false;
        });
    });

    menu.addEventListener("toggle", () => {
        document.body.classList.toggle("mobile-menu-open", menu.open);
        animateMenu(menu.open);
        if (menu.open) closeButton?.focus();
    });

    menu.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
            menu.open = false;
            summary.focus();
            return;
        }

        if (event.key === "Tab" && menu.open && closeButton) {
            const focusable = [closeButton, ...menu.querySelectorAll(".nav-links a")];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });
});
