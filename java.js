document.addEventListener("DOMContentLoaded", () => {
  const ideas = [
    "Draw the view from your window.",
    "Learn the name of a nearby plant.",
    "Send someone a completely unnecessary thank-you.",
    "Take a photo of the smallest interesting thing you see.",
    "Invent a snack you've never tried before.",
    "Write down three ideas that are probably terrible.",
    "Walk until you hear a sound you've never noticed.",
    "Give an ordinary utensil a superhero name.",
    "Find a color and collect three things that match it.",
    "Write a one-sentence story in under ten words."
  ];

  const colors = ["#ff6b35", "#4f7cac", "#f7c548", "#78a89a", "#b58fc7"];
  const button = document.getElementById("surpriseButton");
  const art = document.querySelector(".art");
  const dailyPrompt = document.getElementById("dailyPrompt");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lastIdea = -1;

  dailyPrompt?.setAttribute("aria-live", "polite");

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const menuButton = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");

  if (menuButton && menu) {
    menuButton.setAttribute("aria-expanded", "false");

    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open", !expanded);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  function surprise() {
    if (!button || !dailyPrompt || !art) return;

    let index;
    do {
      index = Math.floor(Math.random() * ideas.length);
    } while (ideas.length > 1 && index === lastIdea);
    lastIdea = index;

    const updateText = (element, text) => {
      if (!reducedMotion && element.animate) {
        element.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
      element.textContent = text;
    };

    updateText(dailyPrompt, ideas[(index + 3) % ideas.length]);
    document.getElementById("surpriseIdea")?.click();
    document.querySelector(".feature-idea")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center"
    });

    if (!reducedMotion) {
      button.classList.remove("is-spinning");
      art.classList.remove("shifted");
      void button.offsetWidth;
      button.classList.add("is-spinning");
      art.classList.add("shifted");
      art.animate(
        [
          { transform: "rotate(0deg) scale(1)" },
          { transform: `rotate(${Math.random() * 8 - 4}deg) scale(1.04)` },
          { transform: "rotate(0deg) scale(1)" }
        ],
        { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
      );

      const rect = button.getBoundingClientRect();
      for (let i = 0; i < 22; i++) {
        const particle = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 22 + Math.random() * 0.3;
        const distance = 55 + Math.random() * 95;
        const size = 5 + Math.random() * 7;
        particle.setAttribute("aria-hidden", "true");
        Object.assign(particle.style, {
          position: "fixed",
          zIndex: "9999",
          left: `${rect.left + rect.width / 2}px`,
          top: `${rect.top + rect.height / 2}px`,
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: Math.random() > 0.5 ? "50%" : "2px",
          background: colors[Math.floor(Math.random() * colors.length)],
          pointerEvents: "none"
        });
        document.body.appendChild(particle);
        const animation = particle.animate(
          [
            { transform: "translate(-50%, -50%) scale(0) rotate(0deg)", opacity: 1 },
            {
              transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance}px)) scale(1) rotate(${Math.random() * 540 - 270}deg)`,
              opacity: 0
            }
          ],
          { duration: 650 + Math.random() * 450, easing: "cubic-bezier(.1,.7,.3,1)" }
        );
        animation.onfinish = () => particle.remove();
      }
    }
  }

  button?.addEventListener("click", surprise);

  document.querySelectorAll(".card").forEach((card, index) => {
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", "false");

    if (!reducedMotion && card.animate) {
      card.animate(
        [
          { opacity: 0, transform: "translateY(14px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 420, delay: index * 75, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    }

    const activateCard = () => {
      document.querySelectorAll(".card").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      card.classList.add("is-active");
      card.setAttribute("aria-pressed", "true");
      if (!reducedMotion && card.animate) {
        card.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.035)" },
            { transform: "scale(1)" }
          ],
          { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
    };

    card.addEventListener("click", activateCard);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateCard();
      }
    });
  });

  document.querySelectorAll("form[data-validate]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
      }
    });
  });
});
