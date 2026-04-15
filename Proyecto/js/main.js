document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navToggleButton = document.querySelector(".nav-toggle-button");
  const navLinks = document.querySelectorAll(".site-nav a");
  const domStatus = document.getElementById("dom-status");

  if (domStatus) {
    const totalNodes = document.querySelectorAll("*").length;
    domStatus.textContent = `DOM cargado: ${totalNodes} nodos detectados en la pagina.`;
  }

  const syncMenuState = () => {
    if (!navToggle || !navToggleButton) return;

    const expanded = navToggle.checked;
    navToggleButton.setAttribute("aria-expanded", String(expanded));
    navToggleButton.setAttribute(
      "aria-label",
      expanded ? "Cerrar menu de navegacion" : "Abrir menu de navegacion"
    );
  };

  if (navToggle) {
    navToggle.addEventListener("change", syncMenuState);
    syncMenuState();
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("is-active"));
      link.classList.add("is-active");

      if (domStatus) {
        domStatus.textContent = `Se selecciono la seccion "${link.textContent.trim()}" usando el arbol DOM.`;
      }

      if (navToggle && window.innerWidth <= 768) {
        navToggle.checked = false;
        syncMenuState();
      }
    });
  });
});
