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
// Types each phrase on, holds it, deletes it, then types the next.
const typedEl = document.getElementById("typed");
const PHRASES = [
  "parallel software",
  "automation that saves time",
  "Linux systems that stay up",
];

if (typedEl && !reduceMotion && PHRASES.length > 1) {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const TICK = 55;        // typing speed
  const DELETE = 30;      // deleting speed
  const HOLD = 1800;      // pause when a phrase is complete
  const PAUSE = 400;      // pause before the next phrase

  typedEl.textContent = "";

  function typeLoop() {
    const phrase = PHRASES[phraseIndex];

    if (!deleting) {
      charIndex++;
      typedEl.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(typeLoop, HOLD);
        return;
      }
      setTimeout(typeLoop, TICK);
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
    setTimeout(typeLoop, DELETE);
  }

  setTimeout(typeLoop, 600);
}

// ---- Footer year ----
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
