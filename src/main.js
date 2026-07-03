// Config for the newsletter signup. In production this would point at a real endpoint.
const CONFIG = {
    NEWSLETTER_ENDPOINT:
        "https://api.luminaceramics.example/v1/newsletter/subscribe",
    SIMULATED_LATENCY_MS: 1000,
    SIMULATED_FAILURE_RATE: 0.2,
};

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

document.getElementById("year").textContent = new Date().getFullYear();

initNavToggle();
initScrollReveal();
initNewsletterForm();
initVesselAnimation();

function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("primaryNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
}

function initScrollReveal() {
    const targets = document.querySelectorAll("[data-animate]");
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );

    targets.forEach((el, index) => {
        el.style.transitionDelay = prefersReducedMotion
            ? "0ms"
            : `${Math.min(index % 4, 3) * 80}ms`;
        observer.observe(el);
    });
}

function initVesselAnimation() {
    if (!prefersReducedMotion) return;
    // Freeze the SMIL sheen animation on its resting frame for reduced-motion users.
    document.querySelectorAll(".vessel animate").forEach((node) => {
        node.setAttribute("repeatCount", "0");
    });
}

function initNewsletterForm() {
    const form = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("email");
    const status = document.getElementById("emailStatus");
    const button = document.getElementById("subscribeBtn");
    if (!form || !emailInput || !status || !button) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", handleSubmit);

    async function handleSubmit(event) {
        event.preventDefault();

        const value = emailInput.value.trim();

        if (!value) {
            setStatus("error", "Enter your email address to subscribe.");
            emailInput.setAttribute("aria-invalid", "true");
            emailInput.focus();
            return;
        }

        if (!emailPattern.test(value)) {
            setStatus(
                "error",
                "That email address doesn\u2019t look right. Double check it and try again.",
            );
            emailInput.setAttribute("aria-invalid", "true");
            emailInput.focus();
            return;
        }

        emailInput.removeAttribute("aria-invalid");
        setLoading(true);
        setStatus("loading", "Sending\u2026");

        try {
            const result = await simulateSubscribe(value);
            if (result.ok) {
                setStatus(
                    "success",
                    "You\u2019re on the list. Look for a note before the next kiln opens.",
                );
                form.reset();
            } else {
                throw new Error(result.message);
            }
        } catch (err) {
            setStatus(
                "error",
                "That didn\u2019t go through. Check your connection and try again.",
            );
        } finally {
            setLoading(false);
        }
    }

    function setLoading(isLoading) {
        button.disabled = isLoading;
        button.querySelector(".btn-label").textContent = isLoading
            ? "Sending"
            : "Subscribe";
    }

    function setStatus(state, message) {
        status.dataset.state = state;
        status.textContent = message;
    }

    // Simulates a call to CONFIG.NEWSLETTER_ENDPOINT without a real backend.
    function simulateSubscribe(email) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const failed = Math.random() < CONFIG.SIMULATED_FAILURE_RATE;
                resolve(
                    failed
                        ? { ok: false, message: "Simulated network failure" }
                        : { ok: true, email },
                );
            }, CONFIG.SIMULATED_LATENCY_MS);
        });
    }
}
