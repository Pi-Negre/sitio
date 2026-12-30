// Paste the deployed Google Apps Script /exec URL here to enable RSVP submissions.
        const RSVP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyxjl3CwtzXiZFNHk70O09Pg67Pp5d6tpddO5IxFK1fv1tg1ypPcyf7p1eoPw73Eij2yQ/exec";

        (function () {
            const form = document.getElementById("rsvp-form");
            const status = document.getElementById("form-status");
            const carSeatsInput = form.querySelector('[name="posti_auto"]');
            const carSeatsField = carSeatsInput.closest(".car-seats-field");
            const songInput = form.querySelector('[name="canzone"]');
            let language = localStorage.getItem("wedding-language") || localStorage.getItem("selectedLanguage") || "it";
            const messages = { sending: "form_sending", ok: "form_success", error: "form_error", config: "form_config" };
            let currentMessage = null, currentStatusClass = "";
            const say = (key, cls) => {
                currentMessage = key;
                currentStatusClass = cls || "";
                renderStatus();
            };
            const renderStatus = () => {
                status.className = "form-status " + currentStatusClass;
                status.textContent = currentMessage
                    ? window.weddingTranslations?.[language]?.[messages[currentMessage]] || ""
                    : "";
            };
            document.addEventListener("languageChanged", event => { language = event.detail.language; renderStatus(); });
            const updateCarSeatsField = () => carSeatsField.classList.toggle("has-value", carSeatsInput.value !== "");
            const resizeSongInput = () => {
                songInput.style.height = "auto";
                songInput.style.height = `${songInput.scrollHeight}px`;
            };
            songInput.addEventListener("input", resizeSongInput);
            window.addEventListener("resize", resizeSongInput);
            form.addEventListener("reset", () => requestAnimationFrame(resizeSongInput));
            carSeatsInput.addEventListener("input", updateCarSeatsField);
            form.addEventListener("reset", () => requestAnimationFrame(updateCarSeatsField));

            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                if (!RSVP_SCRIPT_URL) { say("config", "err"); return; }
                const f = new FormData(form);
                const btn = form.querySelector("button[type=submit]");
                btn.disabled = true; say("sending");
                try {
                    await fetch(RSVP_SCRIPT_URL, {
                        method: "POST", mode: "no-cors", cache: "no-cache",
                        headers: { "Content-Type": "text/plain;charset=utf-8" },
                        body: JSON.stringify({ nome: f.get("nome"), presenza: f.get("presenza"), numero_persone: f.get("numero_persone"), canzone: f.get("canzone"), posti_auto: f.get("posti_auto"), note: f.get("note"), website: f.get("website") })
                    });
                    form.reset(); say("ok", "ok"); form.hidden = true;
                } catch (err) { say("error", "err"); }
                btn.disabled = false;
            });
        })();

        // Keep the home navigation clear over the hero, then give it a page background.
        (function () {
            const nav = document.querySelector(".navbar");
            if (!nav) return;
            const hero = document.querySelector(".hero");
            const onScroll = () => {
                const pastHero = nav.classList.contains("subpage-nav")
                    ? window.scrollY > 10
                    : hero && hero.getBoundingClientRect().bottom <= nav.offsetHeight;
                nav.classList.toggle("scrolled", Boolean(pastHero));
            };
            addEventListener("scroll", onScroll, { passive: true }); onScroll();

        })();
