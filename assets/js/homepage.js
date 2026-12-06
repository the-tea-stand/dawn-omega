const formatCount = (n) => Math.round(n).toLocaleString("en-US");

// Counts the text of `el` up from 0 to `target` with an ease-out curve.
const animateCount = (el, target, duration = 1200) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = formatCount(target);
    return;
  }
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = formatCount(target * eased);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

const populateHomepageHero = () => {
  const section = document.getElementById("homepage-hero-text");
  if (!section || !homepageHero) return;

  const { lines = [], cupsServed = null } = homepageHero;
  const hasCups = Number.isFinite(cupsServed);
  const parts = [];

  if (lines.length) {
    parts.push(lines.join("<br/>"));
  }
  if (hasCups) {
    // The final value is rendered invisibly first to reserve the full width,
    // so the layout doesn't shift while the visible number counts up.
    parts.push(
      `We've served <span class="cups-served-wrapper"><span class="cups-served-sizer" aria-hidden="true">${formatCount(cupsServed)}</span><span id="cups-served" class="cups-served" aria-label="${formatCount(cupsServed)}">0</span></span> cups of free tea<br/>since 2022.`,
    );
  }

  section.innerHTML = `<span>${parts.join("<br/><br/>")}</span>`;

  if (hasCups) {
    animateCount(document.getElementById("cups-served"), cupsServed);
  }
};

const populateHomepageText = () => {
  console.debug("Setting homepage text...");
  populateHomepageHero();
  if (articlesTitle && articlesTitle.length) {
    let section = document.getElementById("articles-section-title");
    section.innerHTML += articlesTitle;
  }
  if (programmingSubtitle && programmingSubtitle.length) {
    let section = document.getElementById("programming-subtitle");
    section.innerHTML += programmingSubtitle;
  }
  if (newsletterSubtitle && newsletterSubtitle.length) {
    let section = document.getElementById("articles-section-subtitle");
    section.innerHTML += newsletterSubtitle;
  }
  // TODO: add subtitles to programming and monthly newsletters
};

const populateHomepageCards = () => {
  const setSectionAttributes = () => {
    console.debug("Setting section attributes...");
    let section = document.getElementById("card-container");
    section.setAttribute("class", "card-container");
  };

  const createCardElements = () => {
    console.debug("Creating card elements...");
    let section = document.getElementById("card-container");
    cards.map((card) => {
      const cardElement = `
        <a href="${card.url}" class="cover-card-link">
            <div class="cover-card" style="background-image: url(${card.image});">
                <div class="gradient">
                    <span class="card-title">
                        ${card.title}
                    </span>
                </div>
            </div>
        </a>
        `;
      section.innerHTML += cardElement;
    });
  };

  if (cards && cards.length > 0) {
    setSectionAttributes();
    createCardElements();
  }
};

const populateGetInvolvedSection = () => {
  console.debug("Setting get involved section...");
  let section = document.getElementById("get-involved-section");
  if (getInvolvedSections && getInvolvedSections.length > 0) {
    section.innerHTML += `<h2 class="section-title">Get Involved</h2>`;
    const teacup = document.createElement("div");
    teacup.className = "teacup-break mt-3";
    teacup.textContent = "🍵";
    section.after(teacup);
  }
  section.classList.add("section-title-container");
  getInvolvedSections.map((item) => {
    if (!item.title || !item.description) {
      console.warn(
        "Skipping get involved item due to missing title or description",
        item,
      );
      return;
    }
    const itemElement = `
        <div class="get-involved-item section-title-container">
          <h5 class="get-involved-title">${item.title}</h5>
          <span class="get-involved-description">${item.description}</span>
          ${
            item.ctaText && item.url
              ? `
            <div class="cover-cta align-center">
              <a href="${item.url}" class="button">${item.ctaText}</a>
            </div>
          `
              : ""
          }
        </div>
      `;
    section.innerHTML += itemElement;
  });
};

populateHomepageText();
populateHomepageCards();
populateGetInvolvedSection();
