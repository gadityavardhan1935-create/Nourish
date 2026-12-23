(() => {
  const WHATSAPP_NUMBER = "919876543210";

  // 1. Image Fallback
  const fallbackLabels = {
    pre: "Preconception",
    mama: "Pregnancy",
    post: "Postpartum",
    thali: "Indian Thali",
    khichdi: "Khichdi",
    upma: "Upma",
    paratha: "Paratha",
    salad: "Sprout Salad",
    dosa: "Ragi Dosa",
  };

  function applyImgFallback(img) {
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    const key = img.getAttribute("data-fallback") || "";
    const label = fallbackLabels[key] || img.alt || "Nourish Her";
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
      '<rect width="400" height="300" fill="#eef2e7"/>' +
      '<circle cx="200" cy="128" r="36" fill="#8ea36e" opacity="0.35"/>' +
      '<text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" ' +
      'font-family="Poppins, sans-serif" font-size="22" font-weight="600" fill="#2f4635">' +
      label +
      "</text></svg>";
    img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => applyImgFallback(img));
    if (img.complete && img.naturalWidth === 0) applyImgFallback(img);
  });

  // 2. Sticky Header & Mobile Menu
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  });

  if (menuToggle && navbar) {
    const setMenu = (open) => {
      navbar.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    };

    menuToggle.addEventListener("click", () => setMenu(!navbar.classList.contains("open")));
    navbar.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  // 3. Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 4. Toast
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  // 5. WhatsApp Status Offer Share
  const shareStatusBtn = document.getElementById("share-status-btn");
  if (shareStatusBtn) {
    shareStatusBtn.addEventListener("click", () => {
      const msg = encodeURIComponent(
        "Found Nourish Her in Hyderabad — dietitian-guided PRE, MAMA & POST Indian meals with a ₹299 tasting box! Check it out."
      );
      window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  // 6. Stage Tabs
  const stageData = {
    pre: {
      pill: "Preconception Readiness",
      title: "Build Micronutrient Reserves Early",
      desc: "Balanced Indian meals rich in folate, iron, plant & dairy protein, and healthy fats to support hormonal balance and fertility preparation.",
      points: ["Folate, iron & clean protein focus", "Weekly & monthly flexible schedules", "Personal dietitian check-in"],
      price: "Starting from Rs. 2499 / week",
      cta: "Select PRE Plan",
      img: "https://www.asterhospitals.in/sites/default/files/2021-12/preconception-care-aster-hospitals-bangalore.jpg",
      fallback: "pre",
    },
    mama: {
      pill: "Pregnancy Care (All Trimesters)",
      title: "Comforting Nutrition for Mom & Baby",
      desc: "Low-spice, hygiene-first meals calibrated for trimester needs—supporting energy, digestion, and steady fetal growth.",
      points: ["1st, 2nd & 3rd trimester adjustments", "Gentle on acidity & morning sickness", "Daily Hyderabad doorstep delivery"],
      price: "Starting from Rs. 2999 / week",
      cta: "Select MAMA Plan",
      img: "https://shanthigynec.com/wp-content/uploads/2026/04/Pregnancy-Care.webp",
      fallback: "mama",
    },
    post: {
      pill: "Postpartum Recovery",
      title: "Warmth, Lactation & Gentle Healing",
      desc: "Traditional healing ingredients tailored for normal and C-section recovery, helping restore strength and milk supply.",
      points: ["Lactation-supportive Indian staples", "Normal & C-section recovery care", "Warm, easy-to-digest portions"],
      price: "Starting from Rs. 3499 / week",
      cta: "Select POST Plan",
      img: "https://forwhenhelpline.org.au/wp-content/uploads/2023/04/cute-newborn-baby-sleeping-mother-s-arms-motherhood-scaled.jpg",
      fallback: "post",
    },
  };

  const tabs = document.querySelectorAll(".stage-tab");
  const stageImg = document.getElementById("stage-img");
  const stagePill = document.getElementById("stage-pill");
  const stageTitle = document.getElementById("stage-title");
  const stageDesc = document.getElementById("stage-desc");
  const stagePoints = document.getElementById("stage-points");
  const stagePrice = document.getElementById("stage-price");
  const stageCta = document.getElementById("stage-cta");

  function setStage(stageKey) {
    const info = stageData[stageKey];
    if (!info) return;
    tabs.forEach((tab) => {
      const active = tab.dataset.stage === stageKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (stageImg) {
      stageImg.dataset.fallbackApplied = "";
      stageImg.setAttribute("data-fallback", info.fallback);
      stageImg.src = info.img;
    }
    if (stagePill) stagePill.textContent = info.pill;
    if (stageTitle) stageTitle.textContent = info.title;
    if (stageDesc) stageDesc.textContent = info.desc;
    if (stagePrice) stagePrice.textContent = info.price;
    if (stageCta) stageCta.textContent = info.cta;
    if (stagePoints) stagePoints.innerHTML = info.points.map((pt) => `<li>${pt}</li>`).join("");
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => setStage(tab.dataset.stage)));

  // 7. Menu Filter & Card Flip/Toast
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      menuCards.forEach((card) => {
        const match = filter === "all" || card.dataset.tag === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  menuCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
      const name = card.querySelector(".menu-name")?.textContent || "Dish";
      const note = card.dataset.note || "Freshly prepared by Nourish Her.";
      showToast(`${name}: ${note}`);
    });
  });

  // 8. Hyderabad Delivery Zone Checker
  const areaCheckInput = document.getElementById("area-check");
  const areaCheckBtn = document.getElementById("area-check-btn");
  const areaResult = document.getElementById("area-result");
  const coreZones = ["banjara", "jubilee", "gachibowli", "madhapur", "kondapur", "hitec", "manikonda", "kukatpally"];

  if (areaCheckBtn && areaCheckInput && areaResult) {
    areaCheckBtn.addEventListener("click", () => {
      const val = areaCheckInput.value.trim().toLowerCase();
      if (!val) {
        areaResult.textContent = "Type a Hyderabad locality to check slot availability.";
        return;
      }
      const supported = coreZones.some((z) => val.includes(z));
      areaResult.textContent = supported
        ? `Available in ${areaCheckInput.value.trim()} — Morning slot 7:30 AM–9:30 AM.`
        : `Custom slot check needed for ${areaCheckInput.value.trim()} — confirm on WhatsApp.`;
      const calcArea = document.getElementById("calc-area");
      if (calcArea) calcArea.value = areaCheckInput.value.trim();
    });
  }

  // 9. Custom Plan & Gift Calculator
  const calcStage = document.getElementById("calc-stage");
  const calcFocus = document.getElementById("calc-focus");
  const calcWeeks = document.getElementById("calc-weeks");
  const calcArea = document.getElementById("calc-area");
  const calcTotal = document.getElementById("calc-total");
  const giftMode = document.getElementById("gift-mode");
  const calcForm = document.getElementById("plan-calc-form");

  const weeklyRates = { pre: 2499, mama: 2999, post: 3499 };
  const focusOptions = {
    pre: ["Hormonal & Folate Prep", "Iron & Fertility Balance", "Weekly Reset"],
    mama: ["Trimester 1 (Gentle & Folate)", "Trimester 2 (Iron & Growth)", "Trimester 3 (Fiber & Light)"],
    post: ["Normal Delivery Recovery", "C-Section Gentle Healing", "Lactation Boost Focus"],
  };

  function syncFocusOptions() {
    if (!calcStage || !calcFocus) return;
    const opts = focusOptions[calcStage.value] || focusOptions.mama;
    calcFocus.innerHTML = opts.map((o) => `<option value="${o}">${o}</option>`).join("");
  }

  function updateCalc() {
    if (!calcStage || !calcWeeks || !calcTotal) return;
    const rate = weeklyRates[calcStage.value] || 2999;
    let total = rate * 4;
    if (calcWeeks.value === "1") total = 299;
    if (calcWeeks.value === "1w") total = rate;
    calcTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  if (calcStage) {
    calcStage.addEventListener("change", () => {
      syncFocusOptions();
      updateCalc();
    });
  }
  if (calcWeeks) calcWeeks.addEventListener("change", updateCalc);
  syncFocusOptions();
  updateCalc();

  document.querySelectorAll(".plan-select").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      setStage(plan);
      if (calcStage) {
        calcStage.value = plan;
        syncFocusOptions();
        updateCalc();
      }
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (calcForm) {
    calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const isGift = Boolean(giftMode?.checked);
      const stageLabel = calcStage?.options[calcStage.selectedIndex]?.text || "MAMA";
      const focusLabel = calcFocus?.value || "";
      const durationLabel = calcWeeks?.options[calcWeeks.selectedIndex]?.text || "4 Weeks";
      const area = calcArea?.value.trim() || "Hyderabad";
      const total = calcTotal?.textContent || "";
      const prefs = Array.from(calcForm.querySelectorAll(".chips-row input:checked")).map((cb) => cb.value);
      const prefText = prefs.length ? prefs.join(", ") : "Standard";
      const prefix = isGift ? "GIFT ENQUIRY for a New Mom" : "Plan Enquiry";

      const text = encodeURIComponent(
        `Hi Nourish Her, ${prefix}: ${stageLabel} (${focusLabel}), ${durationLabel}, Prefs: ${prefText}, Est. ${total}, Area: ${area}.`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    });
  }

  // 10. Referral Pass Generator
  const refName = document.getElementById("ref-name");
  const refGenerate = document.getElementById("ref-generate");
  const refShare = document.getElementById("ref-share");
  const refOutput = document.getElementById("ref-output");
  const refCodeEl = document.getElementById("ref-code");
  let activeCode = "";

  if (refGenerate && refName && refOutput && refCodeEl && refShare) {
    refGenerate.addEventListener("click", () => {
      const clean = (refName.value.trim().replace(/[^a-zA-Z]/g, "").slice(0, 6) || "MOM").toUpperCase();
      activeCode = `NOURISH-${clean}500`;
      refCodeEl.textContent = activeCode;
      refOutput.hidden = false;
      refShare.disabled = false;
      showToast(`Generated ${activeCode}`);
    });

    refShare.addEventListener("click", () => {
      if (!activeCode) return;
      const msg = encodeURIComponent(
        `Use my Nourish Her referral code ${activeCode} for ₹500 off maternal meal plans in Hyderabad!`
      );
      window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  // 11. Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();