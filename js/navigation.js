document.querySelectorAll(".mobile-nav").forEach((menu) => {
    const summary = menu.querySelector("summary");
    const closeButton = menu.querySelector(".mobile-menu-close");
    const backdrop = menu.querySelector(".mobile-menu-backdrop");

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
