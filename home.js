(() => {
  "use strict";

  const WHATSAPP_NUMBER = "919876543210";

  // ---------------------------------------------------------------------------
  // 1. Toast Notification System
  // ---------------------------------------------------------------------------
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  // ---------------------------------------------------------------------------
  // 2. Image Fallback Handler (Bulletproof fallback)
  // ---------------------------------------------------------------------------
  function applyImgFallback(img) {
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    const label = img.getAttribute("data-fallback") || img.alt || "Nourish Her Kitchen";
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">` +
      `<rect width="600" height="400" fill="#f4ede2"/>` +
      `<circle cx="300" cy="180" r="64" fill="#6a886e" opacity="0.25"/>` +
      `<circle cx="300" cy="180" r="48" fill="#1e3a2b" opacity="0.2"/>` +
      `<text x="50%" y="68%" dominant-baseline="middle" text-anchor="middle" ` +
      `font-family="'Playfair Display', serif" font-size="24" font-weight="700" fill="#1e3a2b">${label}</text>` +
      `<text x="50%" y="78%" dominant-baseline="middle" text-anchor="middle" ` +
      `font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="500" fill="#6a886e">Nourish Her • Hyderabad</text>` +
      `</svg>`;
    img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => applyImgFallback(img));
    if (img.complete && img.naturalWidth === 0) applyImgFallback(img);
  });

  // ---------------------------------------------------------------------------
  // 3. Sticky Navigation & Mobile Menu
  // ---------------------------------------------------------------------------
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", window.scrollY > 15);
    }
  });

  if (menuToggle && navbar) {
    const toggleNav = (open) => {
      navbar.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    menuToggle.addEventListener("click", () => {
      toggleNav(!navbar.classList.contains("open"));
    });

    navbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleNav(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleNav(false);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Scroll Reveal Animations
  // ---------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal");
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
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // ---------------------------------------------------------------------------
  // 5. Interactive 30-Second Stage & Nutrition Quiz
  // ---------------------------------------------------------------------------
  let currentQuizStep = 1;
  const quizAnswers = {
    stage: "mama",
    stageName: "Trimester 2 (Growth & Iron)",
    diet: "Vegetarian",
    challenge: "Acidity & Nausea",
  };

  const quizPanes = document.querySelectorAll(".quiz-step-pane");
  const quizDots = document.querySelectorAll(".quiz-step-dot");

  function setQuizStep(step) {
    currentQuizStep = step;
    quizPanes.forEach((pane) => {
      pane.classList.toggle("active", Number(pane.dataset.step) === step);
    });
    quizDots.forEach((dot, idx) => {
      const dotStep = idx + 1;
      dot.classList.toggle("active", dotStep === step);
      dot.classList.toggle("completed", dotStep < step);
    });
  }

  // Step 1: Stage selection
  document.querySelectorAll("[data-quiz-stage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-quiz-stage]").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      quizAnswers.stage = btn.dataset.quizStage;
      quizAnswers.stageName = btn.dataset.quizLabel || btn.querySelector("strong")?.textContent || "Care Plan";
    });
  });

  // Step 2: Diet & symptom selection
  document.querySelectorAll("[data-quiz-diet]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-quiz-diet]").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      quizAnswers.diet = btn.dataset.quizDiet;
    });
  });

  // Step 3: Wellness Goal
  document.querySelectorAll("[data-quiz-goal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-quiz-goal]").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      quizAnswers.challenge = btn.dataset.quizGoal;
    });
  });

  // Quiz Navigation Buttons
  document.querySelectorAll(".quiz-next-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentQuizStep < 3) {
        setQuizStep(currentQuizStep + 1);
      } else {
        renderQuizResults();
        setQuizStep(4);
      }
    });
  });

  document.querySelectorAll(".quiz-prev-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentQuizStep > 1) {
        setQuizStep(currentQuizStep - 1);
      }
    });
  });

  const quizResetBtn = document.getElementById("quiz-reset-btn");
  if (quizResetBtn) {
    quizResetBtn.addEventListener("click", () => setQuizStep(1));
  }

  function renderQuizResults() {
    const resultTitle = document.getElementById("quiz-result-title");
    const resultDesc = document.getElementById("quiz-result-desc");
    const statCal = document.getElementById("quiz-stat-cal");
    const statProtein = document.getElementById("quiz-stat-protein");
    const statKeyMicro = document.getElementById("quiz-stat-micro");
    const statMicroLabel = document.getElementById("quiz-stat-micro-label");
    const resultPlanBtn = document.getElementById("quiz-result-order-btn");

    if (quizAnswers.stage === "pre") {
      if (resultTitle) resultTitle.textContent = "PRE Care — Folate & Micronutrient Reserve";
      if (resultDesc) resultDesc.textContent = `Tailored for ${quizAnswers.diet} with gentle digestive care for ${quizAnswers.challenge}. High bioavailable folate, iron-rich sprouts, and hormone-stabilizing seed rotations.`;
      if (statCal) statCal.textContent = "1,950 kcal";
      if (statProtein) statProtein.textContent = "64g";
      if (statKeyMicro) statKeyMicro.textContent = "500 mcg";
      if (statMicroLabel) statMicroLabel.textContent = "Active Folate";
    } else if (quizAnswers.stage === "post") {
      if (resultTitle) resultTitle.textContent = "POST Care — Postpartum Healing & Lactation Boost";
      if (resultDesc) resultDesc.textContent = `Traditional subah-sham warm Indian recovery for ${quizAnswers.diet}. Includes Gond & Methi panjeeri, Shatavari broth, and zero-irritant healing spices.`;
      if (statCal) statCal.textContent = "2,450 kcal";
      if (statProtein) statProtein.textContent = "78g";
      if (statKeyMicro) statKeyMicro.textContent = "38 mg";
      if (statMicroLabel) statMicroLabel.textContent = "Iron & Calcium";
    } else {
      if (resultTitle) resultTitle.textContent = "MAMA Care — Pregnancy Nutrition & Nausea Ease";
      if (resultDesc) resultDesc.textContent = `Nutritionally balanced for ${quizAnswers.stageName} with ${quizAnswers.diet} preference. Light, alkaline preparations to combat ${quizAnswers.challenge} with zero refined sugars.`;
      if (statCal) statCal.textContent = "2,200 kcal";
      if (statProtein) statProtein.textContent = "72g";
      if (statKeyMicro) statKeyMicro.textContent = "28 mg";
      if (statMicroLabel) statMicroLabel.textContent = "Iron + DHA";
    }

    if (resultPlanBtn) {
      resultPlanBtn.onclick = () => {
        openOrderModal({
          stage: quizAnswers.stage,
          duration: "1", // Tasting box
          focus: quizAnswers.stageName,
          diet: quizAnswers.diet,
        });
      };
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Stage Tabs (PRE, MAMA, POST Journey)
  // ---------------------------------------------------------------------------
  const stageData = {
    pre: {
      pill: "Preconception Preparation",
      title: "Build Maternal Micronutrient Reserves",
      desc: "Clinical nutritionists focus on egg quality, mitochondrial energy, and endometrial health with cold-pressed sesame, sprouted moong, A2 cow ghee, and high-folate greens.",
      points: [
        "Folate & methylcobalamin rich daily greens",
        "Zinc & selenium seed cycling mixes",
        "Hormonal balance with zero refined flour or trans fats",
        "Weekly personal dietitian check-ins",
      ],
      price: "From ₹2,499 / week",
      cta: "Explore PRE Plan",
      img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
      fallback: "Preconception Nutrition",
    },
    mama: {
      pill: "Trimesters 1, 2 & 3 Pregnancy Care",
      title: "Calming Nutrition for Mom & Thriving Baby",
      desc: "Every trimester brings changing digestion. Our Hyderabad cloud kitchen cooks low-spice, soothing Indian thalis that alleviate acidity, nausea, and gestational fatigue while supplying essential DHA, calcium, and iron.",
      points: [
        "Alkaline moong & cumin broths for morning sickness",
        "High-calcium ragi & sesame preparations for bone strength",
        "Low-glycemic options safe for gestational diabetes",
        "Delivered warm in double-wall stainless steel tiffins",
      ],
      price: "From ₹2,999 / week",
      cta: "Explore MAMA Plan",
      img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=80",
      fallback: "Pregnancy Meal Care",
    },
    post: {
      pill: "Postpartum & Lactation Recovery",
      title: "Deep Healing, Warmth & Natural Lactation",
      desc: "Honoring traditional Indian sutika care for both normal and C-section recovery. Gentle digestive spices (ajwain, saunf, hing), pure A2 Gir cow ghee, galactagogue herbs (shatavari, methi), and nourishing dry fruit panjeeri.",
      points: [
        "Natural lactation boosters & galactagogue infusions",
        "Gentle on C-section healing & pelvic floor recovery",
        "A2 Cow Ghee + Gond laddoo & subah-sham warm infusions",
        "Tailored morning & evening hot delivery slots",
      ],
      price: "From ₹3,499 / week",
      cta: "Explore POST Plan",
      img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
      fallback: "Postpartum Care",
    },
  };

  const stageTabs = document.querySelectorAll(".stage-tab");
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

    stageTabs.forEach((tab) => {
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
    if (stageCta) {
      stageCta.textContent = info.cta;
      stageCta.onclick = (e) => {
        e.preventDefault();
        openOrderModal({ stage: stageKey });
      };
    }
    if (stagePoints) {
      stagePoints.innerHTML = info.points.map((pt) => `<li>${pt}</li>`).join("");
    }
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => setStage(tab.dataset.stage));
  });

  // ---------------------------------------------------------------------------
  // 7. Interactive 7-Day Weekly Menu & Daily 5-Meal Timeline
  // ---------------------------------------------------------------------------
  const weeklyMenus = {
    mon: {
      dawn: {
        dish: "Ajwain-Jeera Warm Infusion & Soaked Almonds",
        desc: "Stimulates gentle peristalsis and calms early morning nausea with 6 peeled California almonds.",
        tag: "Digestive",
        macros: "95 kcal • 4g Protein",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Steamed Ragi & Vegetable Idlis with Fresh Mint Chutney",
        desc: "Iron-rich organic finger millet, grated carrots, and fresh coconut-mint chutney with tempering of curry leaves.",
        tag: "Iron Rich",
        macros: "310 kcal • 9g Protein • 3.2mg Iron",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Pomegranate Pearl Bowl & Roasted Makhana",
        desc: "Antioxidant-dense fresh Hyderabad pomegranate seeds paired with ghee-toasted crunchy fox nuts.",
        tag: "Antioxidants",
        macros: "140 kcal • 3g Fiber",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Moong-Methi Dal, Foxtail Millet, Lauki Sabzi & Beet Raita",
        desc: "Complete balanced lunch with A2 Gir cow ghee tadka, cooling bottle gourd, and antioxidant beetroot curd.",
        tag: "Complete Thali",
        macros: "520 kcal • 18g Protein • 6.4mg Iron",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Postpartum/Trimester Gond & Dry Fruit Panjeeri Laddoo",
        desc: "Handcrafted with gum acacia, almonds, walnuts, dates, and pure ghee for back strength and pelvic support.",
        tag: "Strength",
        macros: "185 kcal • 5g Protein • Healthy Fats",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Comforting Yellow Lentil Khichdi with Steamed Beans & Kadhi",
        desc: "Ultra-gentle evening dish prepared with split yellow lentils, cumin, ginger, and probiotic buttermilk soup.",
        tag: "Light & Easy",
        macros: "380 kcal • 14g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    tue: {
      dawn: {
        dish: "Warm Saffron Cardamom Infusion & Walnut Halves",
        desc: "Kashmiri saffron strands with crushed green cardamom and brain-boosting omega-3 walnuts.",
        tag: "Brain Growth",
        macros: "110 kcal • Omega-3 DHA",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Sprouted Moong & Vegetable Poha with Lemon Zing",
        desc: "Flattened red rice tossed with sprouted green gram, crunchy roasted peanuts, and cold-pressed oil.",
        tag: "Folate Rich",
        macros: "320 kcal • 11g Protein • 180mcg Folate",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Tender Coconut Water & Soaked Chia Gel",
        desc: "Natural Hyderabad tender coconut water packed with electrolytes, potassium, and hydration.",
        tag: "Hydration",
        macros: "70 kcal • Potassium Boost",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Spinach Toor Dal, Multigrain Rotis, Bhindi Masala & Cucumber Raita",
        desc: "Fresh spinach purée lentil stew paired with soft, zero-maida hand-rolled rotis and crisp spiced okra.",
        tag: "Complete Thali",
        macros: "540 kcal • 20g Protein • High Fiber",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Shatavari & Herb-Infused Milk with Roasted Pumpkin Seeds",
        desc: "Ayurvedic adaptogen formulation encouraging serene nervous system and milk duct preparation.",
        tag: "Lactation",
        macros: "160 kcal • 6g Protein • Magnesium",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Broken Wheat (Dalia) Vegetable Porridge with Ginger Kadhi",
        desc: "Slow-cooked cracked wheat porridge with sweet peas and carrots; exceptionally soothing for digestion.",
        tag: "Comfort",
        macros: "360 kcal • 12g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    wed: {
      dawn: {
        dish: "Saunf & Dhaniya Cooling Morning Brew",
        desc: "Fennel and coriander seed water known to reduce internal heat, morning heartburn, and leg swelling.",
        tag: "Cooling",
        macros: "45 kcal • Zero Sugar",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Crisp Oats & Lentil Vegetable Dosa with Tomato-Lentil Chutney",
        desc: "Fermented batter of rolled oats and yellow lentils, golden on the griddle with minimum A2 ghee.",
        tag: "Low GI",
        macros: "330 kcal • 12g Protein • 5g Fiber",
        img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Papaya-Free Seasonal Berry & Apple Cup with Flaxseed",
        desc: "Safe, antioxidant-rich diced sweet apples, blueberries, and freshly ground roasted golden flaxseed.",
        tag: "Safe Fruit",
        macros: "125 kcal • 4g Fiber",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Drumstick (Moringa) Sambar, Brown Sonamasuri, Tinda Subzi & Curd",
        desc: "Superfood moringa pods cooked in lentil broth with locally harvested low-arsenic unpolished rice.",
        tag: "Superfood",
        macros: "510 kcal • 17g Protein • Calcium Rich",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Til-Gur (Sesame & Jaggery) Iron Laddoo & Green Herbal Chai",
        desc: "Rich in plant calcium and organic iron; provides natural afternoon stamina without artificial spikes.",
        tag: "Hemoglobin",
        macros: "175 kcal • 4.5mg Iron",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Millet Vegetable Upma with Steamed Moong Sprouts",
        desc: "Barnyard millet cooked with diced beans and gentle hing seasoning, comforting before bedtime.",
        tag: "Light & Easy",
        macros: "340 kcal • 10g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    thu: {
      dawn: {
        dish: "Methi Seed Overnight Infusion & Soaked Figs",
        desc: "Stimulates natural insulin sensitivity and lactation ducts; served with 2 plump soaked Anjeer.",
        tag: "Lactation",
        macros: "90 kcal • Fiber & Iron",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Soft Paneer & Spinach Paratha with Fresh Curd",
        desc: "Fresh cottage cheese and pureed baby spinach folded in 100% whole wheat dough, cooked on cast iron.",
        tag: "Protein Rich",
        macros: "360 kcal • 16g Protein • 240mg Calcium",
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Hydrating Watermelon Cube Bowl with Black Salt & Mint",
        desc: "Hydration powerhouse helpful for fluid balance, electrolytes, and preventing leg cramps.",
        tag: "Electrolytes",
        macros: "85 kcal • Vitamin C",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Chana Dal Lauki, Kodo Millet Pulao, Aloo-Methi & Tomato Rasam",
        desc: "Protein-dense Bengal gram stewed with bottle gourd and comforting Ayurvedic peppercorn rasam.",
        tag: "Complete Thali",
        macros: "550 kcal • 19g Protein • 5.8mg Iron",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Almond-Cardamom Milk with Roasted Sunflower Seeds",
        desc: "Zinc and vitamin E nourishment for tissue resilience and maternal skin elasticity.",
        tag: "Skin & Cell",
        macros: "165 kcal • Zinc Boost",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Soft Moong-Rice Pongal with Pepper-Cumin Ghee Tempering",
        desc: "South Indian comfort classic made with short-grain rice, split moong dal, ginger, and curry leaves.",
        tag: "Comfort",
        macros: "370 kcal • 13g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    fri: {
      dawn: {
        dish: "Ginger-Ajwain Morning Elixir & Soaked Munakka (Raisins)",
        desc: "Traditional Indian black raisins for iron reserves paired with fresh ginger decoction for digestion.",
        tag: "Iron Reserve",
        macros: "95 kcal • 2.5mg Iron",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Mixed Vegetable Vermicelli Upma with Coconut Chutney",
        desc: "Whole wheat semolina strands with green beans, carrots, roasted cashews, and mild ginger.",
        tag: "Light & Easy",
        macros: "310 kcal • 8g Protein",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Fresh Guava Slices with Roasted Cumin & Black Salt",
        desc: "Hyderabad local guava loaded with dietary fiber to prevent pregnancy constipation and vitamin C.",
        tag: "Fiber Boost",
        macros: "110 kcal • 6g Fiber • Vitamin C",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Panchmel Dal, Red Rice, Cabbage-Peas Poriyal & Chaas",
        desc: "5-lentil harmony providing complete amino acid profile, accompanied by tempered spiced cabbage and probiotic spiced buttermilk.",
        tag: "Complete Thali",
        macros: "560 kcal • 22g Protein",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Makhana-Kheer with Jaggery & Dry Dates",
        desc: "Warm dessert sweetened only with organic palm jaggery and crushed dates; pure maternal comfort.",
        tag: "Warm Comfort",
        macros: "190 kcal • Calcium & Iron",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Bottle Gourd (Sorakaya) Stew with Soft Phulkas",
        desc: "Traditional Andhra-style light lauki gravy with cumin and coriander, paired with two soft whole-wheat phulkas.",
        tag: "Gentle",
        macros: "350 kcal • 11g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    sat: {
      dawn: {
        dish: "Warm Cinnamon & Honey Infusion with California Walnuts",
        desc: "Ceylon cinnamon helps regulate steady blood sugar; raw forest honey and crunchy walnuts.",
        tag: "Blood Sugar",
        macros: "105 kcal • Healthy Fats",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Fluffy Sprouted Moong Cheela with Mint Curd Dip",
        desc: "Savory pancake made of pureed sprouted green gram and ginger; zero oil frying on seasoned tawa.",
        tag: "Protein Rich",
        macros: "325 kcal • 15g Protein",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Dragonfruit & Sweet Lime Salad Bowl",
        desc: "Hydrating, mild sweetness that doesn't trigger gestational nausea; high folate and magnesium.",
        tag: "Folate & Hydration",
        macros: "115 kcal • Magnesium",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Healing Thali: Rajma Curry (Mild Trimester Prep), Brown Jeera Rice & Boondi Raita",
        desc: "Kidney beans slow-simmered with hing, ginger, and tomatoes to prevent gas while delivering plant protein.",
        tag: "Complete Thali",
        macros: "570 kcal • 21g Protein • 6.8mg Iron",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Nutrient Seeds & Dry Fruit Bite with Chamomile Tea",
        desc: "Handcrafted energy bar of pumpkin seeds, melon seeds, dates, and calming chamomile flower tea.",
        tag: "Calm Sleep",
        macros: "160 kcal • Calming",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Moong Dal & Vegetable Soup with Steamed Millet Idlis",
        desc: "Silky, warm soup paired with two bite-sized millet idlis for deep restorative nighttime sleep.",
        tag: "Restorative",
        macros: "330 kcal • 12g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
    sun: {
      dawn: {
        dish: "Saffron-Cardamom Warm Water & Soaked Pistachios",
        desc: "Sunday morning luxury brew to uplift spirits and provide vitamin B6.",
        tag: "Vitamin B6",
        macros: "100 kcal • Uplifting",
        img: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=400&q=80",
      },
      breakfast: {
        dish: "Special Sunday Beetroot & Carrot Uttapam with Coriander Chutney",
        desc: "Fermented rice-urad batter topped generously with grated sweet beets, carrots, and ginger.",
        tag: "Iron & Folate",
        macros: "340 kcal • 10g Protein • 3.5mg Iron",
        img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=400&q=80",
      },
      midmorning: {
        dish: "Chilled Tender Coconut Water with Malai",
        desc: "Sweet coconut meat providing healthy medium-chain triglycerides (MCTs) and supreme hydration.",
        tag: "Natural MCTs",
        macros: "130 kcal • Hydration",
        img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
      },
      lunch: {
        dish: "Sunday Celebration Thali: Palak Paneer, Peas Pulao, Dal Tadka & Dry Fruit Kheer",
        desc: "A nutrient celebration! Fresh cottage cheese in pureed baby spinach, mild cumin basmati, and small tasting kheer.",
        tag: "Sunday Special",
        macros: "610 kcal • 24g Protein • High Calcium",
        img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80",
      },
      evening: {
        dish: "Traditional Gond-Atta Panjeeri with Shatavari Tea",
        desc: "Restores vitality, strengthens pelvic muscles, and calms tired backs with Ayurvedic herbs.",
        tag: "Strength",
        macros: "195 kcal • Traditional",
        img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=400&q=80",
      },
      dinner: {
        dish: "Soothing Rice & Moong Khichdi with A2 Ghee & Pomegranate Raita",
        desc: "Light and comforting finish to the week, preparing the mother's body for peaceful rest.",
        tag: "Restful",
        macros: "360 kcal • 13g Protein",
        img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
      },
    },
  };

  const dayChips = document.querySelectorAll(".day-chip");
  const mealTimeline = document.getElementById("meal-timeline");

  function renderDayMenu(dayKey) {
    if (!mealTimeline) return;
    const dayData = weeklyMenus[dayKey] || weeklyMenus.mon;

    dayChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.day === dayKey);
    });

    const slots = [
      { key: "dawn", time: "7:30 AM • Dawn Elixir", label: "Morning Awakening" },
      { key: "breakfast", time: "8:30 AM • Breakfast", label: "Energizing Morning" },
      { key: "midmorning", time: "11:00 AM • Mid-Morning", label: "Hydration & Snack" },
      { key: "lunch", time: "1:00 PM • Healing Thali", label: "Warm Nourish Lunch" },
      { key: "evening", time: "5:00 PM • Evening Snack", label: "Lactation & Strength" },
      { key: "dinner", time: "7:45 PM • Dinner", label: "Gentle Night Care" },
    ];

    mealTimeline.innerHTML = slots
      .map((slot) => {
        const item = dayData[slot.key];
        if (!item) return "";
        return `
        <article class="meal-slot-card" tabindex="0">
          <span class="slot-time">${slot.time}</span>
          <h4 class="slot-name">${slot.label}</h4>
          <div class="slot-thumb">
            <img src="${item.img}" alt="${item.dish}" data-fallback="${item.tag}" />
          </div>
          <strong class="slot-dish-title">${item.dish}</strong>
          <p class="slot-desc">${item.desc}</p>
          <div class="slot-meta">
            <span class="slot-tag">${item.tag}</span>
            <span class="slot-macros">${item.macros}</span>
          </div>
        </article>
      `;
      })
      .join("");

    mealTimeline.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => applyImgFallback(img));
      if (img.complete && img.naturalWidth === 0) applyImgFallback(img);
    });
  }

  dayChips.forEach((chip) => {
    chip.addEventListener("click", () => renderDayMenu(chip.dataset.day));
  });

  // Initial render
  renderDayMenu("mon");

  // ---------------------------------------------------------------------------
  // 8. Hyderabad Delivery Area & PIN Code Validator
  // ---------------------------------------------------------------------------
  const areaCheckInput = document.getElementById("area-check");
  const areaCheckBtn = document.getElementById("area-check-btn");
  const areaResult = document.getElementById("area-result");

  const coreHydZones = [
    "banjara", "jubilee", "gachibowli", "madhapur", "kondapur", "hitec", "manikonda",
    "kukatpally", "begumpet", "somajiguda", "panjagutta", "khairatabad", "himayatnagar",
    "nanakramguda", "kokapet", "tellapur", "miyapur", "chandanagar", "attapur", "mehdipatnam",
    "ameerpet", "srinagar", "film nagar", "kavuri hills", "shaikpet", "durgam cheruvu"
  ];

  const hydPinCodes = [
    "500034", "500033", "500081", "500032", "500084", "500089", "500016", "500082",
    "500029", "500008", "500018", "500072", "500049", "500075", "500048", "500004"
  ];

  if (areaCheckBtn && areaCheckInput && areaResult) {
    areaCheckBtn.addEventListener("click", () => {
      const val = areaCheckInput.value.trim().toLowerCase();
      if (!val) {
        areaResult.textContent = "Please enter your Hyderabad locality or PIN code (e.g., Banjara Hills or 500034).";
        areaResult.style.color = "#c8694d";
        return;
      }

      const matchLocality = coreHydZones.some((z) => val.includes(z));
      const matchPin = hydPinCodes.some((pin) => val.includes(pin));

      if (matchLocality || matchPin) {
        areaResult.innerHTML = `✓ <strong>Service Available in ${areaCheckInput.value.trim()}!</strong> Slots: Morning 7:00–8:30 AM &amp; Lunch 11:30 AM–1:00 PM. Hot delivery guaranteed in thermal stainless steel tiffins.`;
        areaResult.style.color = "#1e824c";

        const calcArea = document.getElementById("calc-area");
        if (calcArea) calcArea.value = areaCheckInput.value.trim();
      } else {
        areaResult.innerHTML = `We deliver custom slots to <em>${areaCheckInput.value.trim()}</em>. Connect on WhatsApp to confirm morning slot timing.`;
        areaResult.style.color = "#c7953d";
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 9. Plan Calculator & Custom Inquiry Builder
  // ---------------------------------------------------------------------------
  const calcStage = document.getElementById("calc-stage");
  const calcFocus = document.getElementById("calc-focus");
  const calcWeeks = document.getElementById("calc-weeks");
  const calcArea = document.getElementById("calc-area");
  const calcTotal = document.getElementById("calc-total");
  const giftMode = document.getElementById("gift-mode");
  const calcForm = document.getElementById("plan-calc-form");

  const weeklyRates = { pre: 2499, mama: 2999, post: 3499 };
  const stageFocusMap = {
    pre: ["Hormone & Folate Prep", "Iron & Fertility Reserve", "Pre-Pregnancy Reset"],
    mama: ["Trimester 1 (Gentle & Folate)", "Trimester 2 (Iron & Fetal Growth)", "Trimester 3 (Fiber & Heartburn Ease)"],
    post: ["Normal Delivery Recovery", "C-Section Healing Care", "Lactation Boost & Strength"],
  };

  function syncCalcFocus() {
    if (!calcStage || !calcFocus) return;
    const list = stageFocusMap[calcStage.value] || stageFocusMap.mama;
    calcFocus.innerHTML = list.map((opt) => `<option value="${opt}">${opt}</option>`).join("");
  }

  function updateCalcTotal() {
    if (!calcStage || !calcWeeks || !calcTotal) return;
    const rate = weeklyRates[calcStage.value] || 2999;
    let total = rate * 4; // default 4w
    if (calcWeeks.value === "1") total = 299; // 1-day tasting box
    if (calcWeeks.value === "1w") total = rate; // 1 week
    if (calcWeeks.value === "4w") total = Math.round(rate * 4 * 0.9); // 10% subscription discount

    calcTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  if (calcStage) {
    calcStage.addEventListener("change", () => {
      syncCalcFocus();
      updateCalcTotal();
    });
  }
  if (calcWeeks) calcWeeks.addEventListener("change", updateCalcTotal);

  syncCalcFocus();
  updateCalcTotal();

  // Plan Card Selection Buttons
  document.querySelectorAll(".plan-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.dataset.plan;
      openOrderModal({ stage: plan, duration: "1w" });
    });
  });

  // Tasting Box Buttons
  document.querySelectorAll(".open-tasting-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openOrderModal({ duration: "1" });
    });
  });

  if (calcForm) {
    calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const isGift = Boolean(giftMode?.checked);
      const stage = calcStage.value;
      const duration = calcWeeks.value;
      const focus = calcFocus.value;
      const area = calcArea?.value.trim() || "Hyderabad";

      openOrderModal({
        stage,
        duration,
        focus,
        area,
        isGift,
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 10. Order Checkout Modal (With Netlify Forms & WhatsApp)
  // ---------------------------------------------------------------------------
  const orderModal = document.getElementById("order-modal");
  const orderForm = document.getElementById("order-checkout-form");
  const orderSuccess = document.getElementById("order-success-screen");
  const orderCloseBtn = document.getElementById("order-modal-close");

  function openOrderModal(params = {}) {
    if (!orderModal) return;

    if (orderForm) {
      orderForm.style.display = "block";
      if (orderSuccess) orderSuccess.style.display = "none";

      const mStage = document.getElementById("modal-stage");
      const mDuration = document.getElementById("modal-duration");
      const mArea = document.getElementById("modal-area");
      const mNotes = document.getElementById("modal-notes");

      if (mStage && params.stage) mStage.value = params.stage;
      if (mDuration && params.duration) mDuration.value = params.duration;
      if (mArea && params.area) mArea.value = params.area;
      if (mNotes && params.focus) mNotes.value = `Focus: ${params.focus}. ${params.isGift ? "GIFT ORDER" : ""}`;

      updateModalTotal();
    }

    orderModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeOrderModal() {
    if (!orderModal) return;
    orderModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (orderCloseBtn) orderCloseBtn.addEventListener("click", closeOrderModal);

  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) closeOrderModal();
    });
  }

  const modalStage = document.getElementById("modal-stage");
  const modalDuration = document.getElementById("modal-duration");
  const modalTotal = document.getElementById("modal-price-display");

  function updateModalTotal() {
    if (!modalStage || !modalDuration || !modalTotal) return;
    const rate = weeklyRates[modalStage.value] || 2999;
    let total = rate * 4;
    if (modalDuration.value === "1") total = 299;
    if (modalDuration.value === "1w") total = rate;
    if (modalDuration.value === "4w") total = Math.round(rate * 4 * 0.9);
    modalTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  if (modalStage) modalStage.addEventListener("change", updateModalTotal);
  if (modalDuration) modalDuration.addEventListener("change", updateModalTotal);

  // Modal WhatsApp Order Dispatch
  const orderWhatsAppBtn = document.getElementById("order-whatsapp-btn");
  if (orderWhatsAppBtn && orderForm) {
    orderWhatsAppBtn.addEventListener("click", () => {
      const name = document.getElementById("modal-name")?.value.trim() || "Mom";
      const phone = document.getElementById("modal-phone")?.value.trim() || "";
      const stage = modalStage?.options[modalStage.selectedIndex]?.text || "MAMA";
      const duration = modalDuration?.options[modalDuration.selectedIndex]?.text || "1-Day Tasting Box";
      const slot = document.getElementById("modal-slot")?.value || "Morning (7:00-8:30 AM)";
      const address = document.getElementById("modal-address")?.value.trim() || "";
      const notes = document.getElementById("modal-notes")?.value.trim() || "None";
      const price = modalTotal?.textContent || "₹299";

      const text = encodeURIComponent(
        `Hi Nourish Her,\n` +
        `I would like to confirm my Meal Care Booking:\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Stage & Plan: ${stage}\n` +
        `• Duration: ${duration} (${price})\n` +
        `• Delivery Slot: ${slot}\n` +
        `• Address: ${address}\n` +
        `• Dietary & Doctor Notes: ${notes}\n\n` +
        `Please confirm hot delivery timing in Hyderabad!`
      );

      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
      showToast("Redirecting to WhatsApp with your order summary...");
    });
  }

  // Modal Online Netlify Form Submission
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = orderForm.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Confirming Order...";
      }

      const formData = new FormData(orderForm);
      const urlEncoded = new URLSearchParams(formData).toString();

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: urlEncoded,
      })
        .then((response) => {
          // On Netlify production, forms return 200/303.
          // On local dev without forms emulation, server may return 405 or 200.
          renderOrderConfirmation();
        })
        .catch((err) => {
          console.warn("Local form fallback, rendering receipt:", err);
          renderOrderConfirmation();
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Confirm Order Online";
          }
        });

      function renderOrderConfirmation() {
        const orderNum = "NH-HYD" + Math.floor(100000 + Math.random() * 900000);
        const recId = document.getElementById("receipt-id");
        const recName = document.getElementById("receipt-name");
        const recPlan = document.getElementById("receipt-plan");
        const recAmount = document.getElementById("receipt-amount");
        const recSlot = document.getElementById("receipt-slot");

        if (recId) recId.textContent = orderNum;
        if (recName) recName.textContent = document.getElementById("modal-name")?.value || "Customer";
        if (recPlan) recPlan.textContent = modalStage?.options[modalStage.selectedIndex]?.text || "Maternal Plan";
        if (recAmount) recAmount.textContent = modalTotal?.textContent || "₹299";
        if (recSlot) recSlot.textContent = document.getElementById("modal-slot")?.value || "Morning 7:00-8:30 AM";

        orderForm.style.display = "none";
        if (orderSuccess) orderSuccess.style.display = "block";
        showToast(`Order Confirmed! Ref: ${orderNum}`);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 11. Free Dietitian Consultation Modal
  // ---------------------------------------------------------------------------
  const consultModal = document.getElementById("consult-modal");
  const consultForm = document.getElementById("consult-form");
  const consultCloseBtn = document.getElementById("consult-modal-close");

  function openConsultModal() {
    if (!consultModal) return;
    consultModal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeConsultModal() {
    if (!consultModal) return;
    consultModal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-consult-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openConsultModal();
    });
  });

  if (consultCloseBtn) consultCloseBtn.addEventListener("click", closeConsultModal);

  if (consultModal) {
    consultModal.addEventListener("click", (e) => {
      if (e.target === consultModal) closeConsultModal();
    });
  }

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = consultForm.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Scheduling...";
      }

      const formData = new FormData(consultForm);
      const urlEncoded = new URLSearchParams(formData).toString();

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: urlEncoded,
      })
        .then(() => {
          showToast("Consultation Call Booked! A dietitian will reach out shortly.");
          closeConsultModal();
        })
        .catch(() => {
          // WhatsApp fallback
          const name = document.getElementById("consult-name")?.value || "";
          const stage = document.getElementById("consult-stage")?.value || "";
          const text = encodeURIComponent(
            `Hi Nourish Her, I'd like to book a 15-min free Dietitian consultation for ${name} (${stage}).`
          );
          window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
          closeConsultModal();
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Confirm Free 15-Min Call";
          }
        });
    });
  }

  // ---------------------------------------------------------------------------
  // 12. Mom-to-Mom Referral Pass Generator
  // ---------------------------------------------------------------------------
  const refName = document.getElementById("ref-name");
  const refGenerate = document.getElementById("ref-generate");
  const refShare = document.getElementById("ref-share");
  const refCopy = document.getElementById("ref-copy");
  const refOutput = document.getElementById("ref-output");
  const refCodeEl = document.getElementById("ref-code");
  let activeCode = "";

  if (refGenerate && refName && refOutput && refCodeEl) {
    refGenerate.addEventListener("click", () => {
      const val = refName.value.trim().replace(/[^a-zA-Z]/g, "").slice(0, 6) || "MOM";
      activeCode = `NOURISH-${val.toUpperCase()}500`;
      refCodeEl.textContent = activeCode;
      refOutput.hidden = false;
      if (refShare) refShare.disabled = false;
      if (refCopy) refCopy.disabled = false;
      showToast(`Generated Pass: ${activeCode} (₹500 OFF)`);
    });

    if (refShare) {
      refShare.addEventListener("click", () => {
        if (!activeCode) return;
        const msg = encodeURIComponent(
          `Hey! I'm using Nourish Her for fresh maternal meals in Hyderabad. Use my personal ₹500 pass code *${activeCode}* on any 1-week or monthly meal plan: https://rainbow-torte-522029.netlify.app`
        );
        window.open(`https://wa.me/?text=${msg}`, "_blank", "noopener,noreferrer");
      });
    }

    if (refCopy) {
      refCopy.addEventListener("click", () => {
        if (!activeCode) return;
        navigator.clipboard?.writeText(activeCode).then(() => {
          showToast(`Copied ${activeCode} to clipboard!`);
        });
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 13. Year Stamp & Global Key Listener
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeOrderModal();
      closeConsultModal();
    }
  });
})();
