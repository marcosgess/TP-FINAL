document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initCalculator();
  initModal();
  initContactForm();
  initBackToTop();
});

function initMobileMenu() {
  const kebabBtn = document.getElementById("kebab-btn");
  const nav = document.getElementById("main-nav");

  if (!kebabBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    kebabBtn.setAttribute("aria-expanded", "false");
  };

  kebabBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    kebabBtn.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cierra el menú si la ventana pasa a tamaño escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}


const IMPACT = {
  costPerTree: 1500,   // ARS por árbol
  co2PerTree: 25,      // kg de CO2 absorbido por árbol al año
  waterPerTree: 50      // litros de agua usados el primer año
};

function initCalculator() {
  const form = document.getElementById("calc-form");
  const input = document.getElementById("calc-input");
  const label = document.getElementById("calc-label");
  const hint = document.getElementById("calc-hint");
  const modeRadios = document.querySelectorAll('input[name="calc-mode"]');

  if (!form) return;

  modeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.value === "monto" && radio.checked) {
        label.textContent = "Monto a donar (ARS)";
        input.placeholder = "Ej: 15000";
        hint.textContent = "Cada árbol nativo cuesta aproximadamente $1.500 ARS.";
      } else if (radio.value === "arboles" && radio.checked) {
        label.textContent = "Cantidad de árboles";
        input.placeholder = "Ej: 10";
        hint.textContent = "Indicá cuántos árboles querés financiar.";
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const rawValue = parseFloat(input.value);
    if (isNaN(rawValue) || rawValue <= 0) {
      input.focus();
      return;
    }

    const mode = form.querySelector('input[name="calc-mode"]:checked').value;

    let trees, amount;
    if (mode === "monto") {
      amount = rawValue;
      trees = Math.max(1, Math.round(amount / IMPACT.costPerTree));
    } else {
      trees = Math.max(1, Math.round(rawValue));
      amount = trees * IMPACT.costPerTree;
    }

    const co2 = trees * IMPACT.co2PerTree;
    const water = trees * IMPACT.waterPerTree;

    updateResults({ trees, co2, water, amount });
    openModal();
  });
}

function updateResults({ trees, co2, water, amount }) {
  const fmt = new Intl.NumberFormat("es-AR");
  document.getElementById("result-trees").textContent = fmt.format(trees);
  document.getElementById("result-co2").textContent = fmt.format(co2);
  document.getElementById("result-water").textContent = fmt.format(water);
  document.getElementById("result-amount").textContent = `$${fmt.format(amount)}`;
}

function initModal() {
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("modal-close");

  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) {
      closeModal();
    }
  });

  const modalCta = document.getElementById("modal-cta");
  if (modalCta) modalCta.addEventListener("click", closeModal);
}

function openModal() {
  document.getElementById("modal-overlay").classList.add("is-open");
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("is-open");
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      feedback.textContent = "Revisá los campos obligatorios antes de enviar.";
      feedback.className = "form-feedback error";
      return;
    }

    feedback.textContent = "¡Gracias! Recibimos tu mensaje y te vamos a responder pronto.";
    feedback.className = "form-feedback success";
    form.reset();
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 480) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}