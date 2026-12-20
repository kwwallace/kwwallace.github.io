// =========================================================
// Portfolio — behavior
// Small, dependency-free. Everything is optional: the site
// works fine with JS disabled.
// =========================================================

// ---- Mobile nav toggle ----
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close the menu after tapping a link
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

// ---- Reveal-on-scroll ----
// Adds .visible when elements enter the viewport.
const revealEls = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

// ---- Typewriter effect in the hero ----
// Cycles through phrases in #typed. Edit PHRASES to make it yours.
const typedEl = document.getElementById("typed");
const PHRASES = [
  "parallel software",
  "automation that saves time",
  "Linux systems that stay up",
];

if (typedEl && !reduceMotion && PHRASES.length > 1) {
  let phraseIndex = 0;
  let charIndex = PHRASES[0].length; // start with the first phrase shown
  let deleting = false;

  const TICK = 55;        // typing/deleting speed
  const HOLD = 1800;      // pause when a phrase is complete
  const PAUSE = 400;      // pause before deleting

  function typeLoop() {
    const phrase = PHRASES[phraseIndex];

    if (!deleting) {
      // (first phrase is already complete, so we wait then delete)
      charIndex = phrase.length;
      setTimeout(() => {
        deleting = true;
        typeLoop();
      }, HOLD);
      return;
    }

    charIndex--;
    typedEl.textContent = phrase.slice(0, charIndex);

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % PHRASES.length;
      setTimeout(typeLoop, PAUSE);
      return;
    }
    setTimeout(typeLoop, deleting ? 30 : TICK);
  }

  // First deletion after the initial phrase has been seen
  setTimeout(typeLoop, HOLD);
}

// ---- Footer year ----
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
