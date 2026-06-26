(() => {
  const langButtons = document.querySelectorAll("[data-set-lang]");
  const stored = localStorage.getItem("animalMemorySiteLang");
  const initialLang = stored || document.documentElement.lang || "he";

  function applyLanguage(lang) {
    const isHebrew = lang === "he";
    document.documentElement.lang = lang;
    document.documentElement.dir = isHebrew ? "rtl" : "ltr";
    document.body.dataset.lang = lang;
    document.body.dir = isHebrew ? "rtl" : "ltr";
    localStorage.setItem("animalMemorySiteLang", lang);

    langButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });

    document.querySelectorAll("[data-title-he]").forEach((node) => {
      document.title = isHebrew ? node.dataset.titleHe : node.dataset.titleEn;
    });
  }

  langButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.setLang));
  });

  applyLanguage(initialLang === "en" ? "en" : "he");
})();
