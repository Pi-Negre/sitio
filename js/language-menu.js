document.querySelectorAll(".home-nav .lang-switcher select#lang-select").forEach((select) => {
    const control = document.createElement("div");
    const toggle = document.createElement("button");
    const menu = document.createElement("div");
    control.className = "language-menu-control";
    toggle.className = "language-menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Choose language");
    toggle.setAttribute("aria-haspopup", "menu");
    toggle.setAttribute("aria-expanded", "false");
    menu.className = "language-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;

    const choices = [...select.options].filter((option) => option.value);
    const buttons = choices.map((option) => {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("role", "menuitemradio");
        button.dataset.language = option.value;
        button.textContent = option.textContent.trim();
        menu.append(button);
        return button;
    });

    select.classList.add("language-native-source");
    control.append(toggle, menu);
    select.parentElement.append(control);

    const closeMenu = (restoreFocus = false) => {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        if (restoreFocus) toggle.focus({ preventScroll: true });
    };

    const render = (language) => {
        toggle.textContent = choices.find((option) => option.value === language)?.textContent.trim() || "ITA";
        toggle.setAttribute("aria-label", language === "en" ? "Choose language, English selected" : "Choose language, Italian selected");
        buttons.forEach((button) => {
            button.setAttribute("aria-checked", String(button.dataset.language === language));
            button.setAttribute("aria-current", String(button.dataset.language === language));
        });
        closeMenu();
    };

    toggle.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
        toggle.setAttribute("aria-expanded", String(!menu.hidden));
        if (!menu.hidden) {
            const selected = buttons.find((button) => button.dataset.language === select.value);
            (selected || buttons[0])?.focus();
        }
    });

    buttons.forEach((button) => {
        button.addEventListener("click", async () => {
            await window.weddingLanguageReady;
            select.value = button.dataset.language;
            select.dispatchEvent(new Event("change", { bubbles: true }));
            closeMenu(true);
        });
    });

    control.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !menu.hidden) {
            event.preventDefault();
            closeMenu(true);
        }
    });

    document.addEventListener("pointerdown", (event) => {
        if (!control.contains(event.target) && !menu.hidden) closeMenu();
    });

    document.addEventListener("languageChanged", (event) => render(event.detail.language));
    render(select.value || "it");
    window.weddingLanguageReady?.then(({ language }) => render(language));
});
