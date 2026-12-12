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

// Returns the first popup that hasn't ended yet, earliest start first, with
// parkPopupDefaults filled in.  Returns null if there is none.
const findNextParkPopup = () => {
  if (typeof parkPopups === "undefined" || !Array.isArray(parkPopups)) {
    return null;
  }
  const defaults = typeof parkPopupDefaults === "undefined" ? {} : parkPopupDefaults;
  const now = new Date();

  const upcoming = parkPopups
    .filter((popup) => popup && popup.day && popup.startTime && popup.endTime)
    .map((popup) => ({
      ...defaults,
      ...popup,
      start: buildDateET(popup.day, popup.startTime),
      end: buildDateET(popup.day, popup.endTime),
    }))
    .filter((popup) => popup.end > now)
    .sort((a, b) => a.start - b.start);

  return upcoming[0] ?? null;
};

const populateNextParkPopup = () => {
  const section = document.getElementById("next-popup");
  if (!section) return;

  const popup = findNextParkPopup();
  if (!popup) return; // nothing upcoming, hide the section

  const { host, location, lat, lon, start, end } = popup;

  const row = (label, valueHtml, id = "") =>
    `<div class="pb-row"><span class="pb-label">${label}</span><span${id ? ` id="${id}"` : ""}>${valueHtml}</span></div>`;

  const locationHtml = location?.url
    ? `<a href="${location.url}">${location.name}</a>`
    : (location?.name ?? "");

  section.innerHTML = `
    <h1 class="next-popup-title">Next Park Popup</h1>
    <div class="next-popup-table">
    <div class="pb-info">
      ${host ? row("Host", host) : ""}
      ${row("Date", start.toLocaleString("en-US", dateDisplayOptions))}
      ${row("Time", formatTimeRange(start, end))}
      ${lat != null && lon != null ? row("Forecast", "Loading…", "next-popup-forecast") : ""}
      ${locationHtml ? row("Location", locationHtml, "next-popup-location") : ""}
    </div>
    </div>`;

  const forecastEl = document.getElementById("next-popup-forecast");
  if (forecastEl) {
    fetchForecast(start, lat, lon)
      .then(({ description, temp, wind }) => {
        forecastEl.textContent = `${description} · ${temp}°F · ${wind} mph winds`;
      })
      .catch(() => {
        forecastEl.textContent = "Forecast unavailable";
      });
  }
};

const populateFeaturedSection = () => {
  const section = document.getElementById("featured-section");
  if (!section || typeof featuredSection === "undefined" || !featuredSection)
    return;

  const { title, copy, buttonText, buttonLink } = featuredSection;
  if (!title && !copy) return;

  if (title) {
    const heading = document.createElement("h1");
    heading.className = "featured-section-title";
    heading.textContent = title;
    section.appendChild(heading);
  }
  if (copy) {
    const body = document.createElement("div");
    body.className = "featured-section-copy";
    body.innerHTML = copy; // raw HTML from settings.js
    section.appendChild(body);
  }
  if (buttonText && buttonLink) {
    const cta = document.createElement("div");
    cta.className = "cover-cta";
    const link = document.createElement("a");
    link.className = "button";
    link.href = buttonLink;
    link.textContent = buttonText;
    cta.appendChild(link);
    section.appendChild(cta);
  }
};

const populateHomepageText = () => {
  console.debug("Setting homepage text...");
  populateHomepageHero();
  populateNextParkPopup();
  populateFeaturedSection();
  if (articlesTitle && articlesTitle.length) {
    let section = document.getElementById("articles-section-title");
    section.innerHTML += articlesTitle;
  }
  if (newsletterSubtitle && newsletterSubtitle.length) {
    let section = document.getElementById("articles-section-subtitle");
    section.innerHTML += newsletterSubtitle;
  }
  // TODO: add a subtitle to the monthly newsletter
};

const populateGetInvolvedSection = () => {
  console.debug("Setting get involved section...");
  let section = document.getElementById("get-involved-section");
  if (getInvolvedSections && getInvolvedSections.length > 0) {
    section.innerHTML += `<h1 class="section-title">Get Involved</h1>`;
    const separator = document.createElement("div");
    separator.className = "section-separator section-separator--flipped mt-3";
    const img = document.createElement("img");
    img.src = section.dataset.dividerSrc;
    img.alt = "";
    img.setAttribute("role", "presentation");
    separator.appendChild(img);
    section.after(separator);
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
populateGetInvolvedSection();
