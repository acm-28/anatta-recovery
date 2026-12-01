(function () {
  const cfg = window.ANATTA_CONFIG || {};

  // 1. Inyectar datos desde config.js
  document.querySelectorAll("[data-brand]").forEach((el) => {
    if (cfg.brandName) el.textContent = cfg.brandName;
  });

  document.querySelectorAll("[data-city]").forEach((el) => {
    if (cfg.city) el.textContent = cfg.city;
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

  // 2. Barra de progreso al hacer scroll + Spotlight que sigue el mouse
  const scrollBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!scrollBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  const hero = document.getElementById("inicio");
  if (hero) {
    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty("--mx", `${x.toFixed(1)}%`);
      hero.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  }

  // 3. Animaciones Reveal al entrar en pantalla
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // 4. Interacción 1: Diagnóstico rápido según entrenamiento
  const diagData = {
    running: {
      focus: "Fascia plantar, gemelos y banda iliotibial",
      routine: "2 min pelota bajo pie/gemelo + 2 min banda en cadera + electrolitos fríos",
      kit: "Combo Recovery Pro (Kit + Electrolitos)",
      tip: "TIP: Ideal post-fondos con calor en CABA",
      product: "Combo Recovery Pro — Perfil Running"
    },
    gym: {
      focus: "Zona escapular, dorsales, cuello y hombros",
      routine: "2 min pelota entre omóplatos contra la pared + 2 min movilidad con banda",
      kit: "Kit Recovery Esencial",
      tip: "TIP: Descargá espalda alta antes de dormir",
      product: "Kit Recovery Esencial — Perfil Gym & Espalda"
    },
    pilates: {
      focus: "Estabilidad de cadera, glúteo medio y tobillos",
      routine: "2 min activación con banda textil + 2 min liberación plantar",
      kit: "Kit Recovery Esencial",
      tip: "TIP: Entra en la mochila para llevar al estudio",
      product: "Kit Recovery Esencial — Perfil Pilates & Movilidad"
    },
    verano: {
      focus: "Deshidratación, calambres y fatiga térmica",
      routine: "1 sobre de electrolitos post-movimiento + 3 min descarga muscular",
      kit: "Combo Recovery Pro + Reposición día 25",
      tip: "TIP: Reponé sodio, potasio y magnesio cada 30 días",
      product: "Combo Recovery Pro — Perfil Calor & Verano"
    }
  };

  const diagResult = document.getElementById("diagResult");
  const diagOrderBtn = document.getElementById("diagOrderBtn");
  document.querySelectorAll("[data-diag]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-diag");
      const info = diagData[key];
      if (!info || !diagResult) return;

      document.querySelectorAll("[data-diag]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      diagResult.classList.add("updating");

      setTimeout(() => {
        document.getElementById("diagFocus").textContent = info.focus;
        document.getElementById("diagRoutine").textContent = info.routine;
        document.getElementById("diagKit").textContent = info.kit;
        document.getElementById("diagTip").textContent = info.tip;
        if (diagOrderBtn) diagOrderBtn.setAttribute("data-product", info.product);
        diagResult.classList.remove("updating");
      }, 150);
    });
  });

  // 5. Interacción 2: Switch Compra Única vs Con Reposición Mensual + Tilt 3D
  const priceEsencial = document.getElementById("priceEsencial");
  const pricePro = document.getElementById("pricePro");
  const noteEsencial = document.getElementById("noteEsencial");
  const notePro = document.getElementById("notePro");
  const btnEsencial = document.getElementById("btnEsencial");
  const btnPro = document.getElementById("btnPro");

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      document.querySelectorAll("[data-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const pEsencial = (cfg.prices && cfg.prices.kitEsencial) || "$21.500";
      const pPro = (cfg.prices && cfg.prices.comboPro) || "$36.500";
      const pRepo = (cfg.prices && cfg.prices.reposicionMensual) || "$16.500";

      if (mode === "mensual") {
        if (priceEsencial) priceEsencial.textContent = `${pEsencial} + ${pRepo}/mes`;
        if (noteEsencial) noteEsencial.textContent = "Kit inicial + caja mensual de electrolitos desde el mes 2";
        if (btnEsencial) btnEsencial.setAttribute("data-product", `Kit Esencial (${pEsencial}) + Reposición mensual (${pRepo})`);

        if (pricePro) pricePro.textContent = `${pPro} → ${pRepo}/mes`;
        if (notePro) notePro.textContent = "Envío bonificado al día 25 en tu reposición mensual en CABA/GBA";
        if (btnPro) btnPro.setAttribute("data-product", `Combo Pro (${pPro}) + Reposición mensual (${pRepo})`);
      } else {
        if (priceEsencial) priceEsencial.textContent = pEsencial;
        if (noteEsencial) noteEsencial.textContent = "Pago único · Sin vencimiento";
        if (btnEsencial) btnEsencial.setAttribute("data-product", `Kit Recovery Esencial (${pEsencial})`);

        if (pricePro) pricePro.textContent = pPro;
        if (notePro) notePro.textContent = "Kit físico + 1 caja cerrada de electrolitos (RNE/RNPA)";
        if (btnPro) btnPro.setAttribute("data-product", `Combo Recovery Pro (${pPro})`);
      }
    });
  });

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 768) return;
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -5;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 6. Interacción 3: Timer Ritual Solar (SVG Ring)
  const phases = [
    { label: "FASE 01 · LIBERACIÓN", duration: 120 },
    { label: "FASE 02 · MOVILIDAD", duration: 120 },
    { label: "FASE 03 · HIDRATACIÓN", duration: 60 }
  ];
  const CIRCUMFERENCE = 2 * Math.PI * 82;
  let activePhase = 0;
  let remaining = phases[0].duration;
  let timerId = null;

  const timerClock = document.getElementById("timerClock");
  const timerLabel = document.getElementById("timerLabel");
  const timerRing = document.getElementById("timerRing");
  const timerToggleBtn = document.getElementById("timerToggleBtn");
  const timerResetBtn = document.getElementById("timerResetBtn");

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimer() {
    const total = phases[activePhase].duration;
    if (timerClock) timerClock.textContent = formatTime(remaining);
    if (timerLabel) timerLabel.textContent = phases[activePhase].label;
    if (timerRing) {
      const progress = 1 - remaining / total;
      timerRing.style.strokeDashoffset = (CIRCUMFERENCE * progress).toFixed(2);
    }
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    if (timerToggleBtn) timerToggleBtn.textContent = "Iniciar";
  }

  function selectPhase(idx) {
    stopTimer();
    activePhase = idx;
    remaining = phases[idx].duration;
    document.querySelectorAll("[data-phase]").forEach((t, i) => {
      t.classList.toggle("active", i === idx);
    });
    renderTimer();
  }

  document.querySelectorAll("[data-phase]").forEach((tab) => {
    tab.addEventListener("click", () => {
      selectPhase(Number(tab.getAttribute("data-phase")) || 0);
    });
  });

  if (timerToggleBtn) {
    timerToggleBtn.addEventListener("click", () => {
      if (timerId) {
        stopTimer();
        return;
      }
      if (remaining <= 0) remaining = phases[activePhase].duration;
      timerToggleBtn.textContent = "Pausar";
      timerId = setInterval(() => {
        remaining -= 1;
        renderTimer();
        if (remaining <= 0) {
          stopTimer();
          if (activePhase < phases.length - 1) {
            selectPhase(activePhase + 1);
          }
        }
      }, 1000);
    });
  }

  if (timerResetBtn) {
    timerResetBtn.addEventListener("click", () => selectPhase(activePhase));
  }

  renderTimer();

  // 7. Interacción 4: FAQ Acordeón
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // 8. Modal / WhatsApp trigger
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
        modalMsg.textContent = `Consulta seleccionada: "${product}". Todavía estamos vinculando nuestro WhatsApp Business; escribinos por email (${cfg.email}) o Instagram (${cfg.instagramHandle}) y coordinamos entrega en CABA/GBA.`;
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
