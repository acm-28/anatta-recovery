(function () {
  const cfg = window.ANATTA_CONFIG || {};

  document.querySelectorAll("[data-brand]").forEach((el) => {
    if (cfg.brandName) el.textContent = cfg.brandName;
  });

  document.querySelectorAll("[data-city]").forEach((el) => {
    if (cfg.city) el.textContent = cfg.city;
  });

  document.querySelectorAll("[data-price]").forEach((el) => {
    const key = el.getAttribute("data-price");
    if (cfg.prices && cfg.prices[key]) {
      el.textContent = cfg.prices[key];
    }
  });

  const emailHref = cfg.email
    ? `mailto:${cfg.email}?subject=${encodeURIComponent("Consulta — Anatta Recovery (CABA)")}`
    : "#";

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", emailHref);
    if (el.textContent.trim() === "Email" && cfg.email) {
      el.textContent = cfg.email;
    }
  });

  document.querySelectorAll("[data-instagram-link]").forEach((el) => {
    if (cfg.instagramUrl) el.setAttribute("href", cfg.instagramUrl);
    if (cfg.instagramHandle) el.textContent = `Instagram (${cfg.instagramHandle})`;
  });

  const modal = document.getElementById("contactModal");
  const modalMsg = document.getElementById("modalMessage");
  const modalEmailBtn = document.getElementById("modalEmailBtn");
  const modalIgBtn = document.getElementById("modalIgBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  if (modalEmailBtn) modalEmailBtn.setAttribute("href", emailHref);
  if (modalIgBtn && cfg.instagramUrl) modalIgBtn.setAttribute("href", cfg.instagramUrl);

  function closeModal() {
    if (modal) modal.classList.remove("open");
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.querySelectorAll("[data-wa-trigger]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const product = btn.getAttribute("data-product") || "Anatta Recovery";
      const cleanPhone = (cfg.whatsappNumber || "").replace(/\D/g, "");

      if (cleanPhone.length >= 10) {
        const text = `Hola! Vengo desde la web de Anatta y quiero consultar por: ${product}`;
        window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else if (modal) {
        modalMsg.textContent = `Consulta seleccionada: "${product}". Todavía estamos terminando de vincular nuestra línea de WhatsApp Business; escribinos por email (${cfg.email}) o Instagram (${cfg.instagramHandle}) y coordinamos tu entrega en CABA/GBA.`;
        if (modalEmailBtn) {
          modalEmailBtn.setAttribute(
            "href",
            `mailto:${cfg.email}?subject=${encodeURIComponent("Pedido / Consulta: " + product)}`
          );
        }
        modal.classList.add("open");
      }
    });
  });
})();
