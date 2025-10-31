const tabs = document.querySelectorAll(".persona-tab");
const personaCards = document.querySelectorAll(".persona-card");
const currentYear = document.getElementById("year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const setActivePersona = (persona) => {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.persona === persona;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });

  personaCards.forEach((card) => {
    const isActive = card.dataset.personaPanel === persona;
    card.classList.toggle("is-active", isActive);
  });
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActivePersona(tab.dataset.persona);
    document.getElementById("personas")?.scrollIntoView({
      behavior: window.innerWidth < 768 ? "smooth" : "auto",
      block: "start",
    });
  });
});

// Graceful fallback in case no persona marked active
if (!document.querySelector(".persona-tab.is-active") && tabs.length) {
  setActivePersona(tabs[0].dataset.persona);
}
