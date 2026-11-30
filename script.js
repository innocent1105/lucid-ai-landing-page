const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  mainNav?.classList.toggle("is-open", !isExpanded);
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll("form[data-mailto-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [];
    data.forEach((value, key) => {
      if (String(value).trim()) lines.push(`${key}: ${value}`);
    });
    const subject = form.dataset.subject || "Website inquiry";
    const email = form.dataset.email || "hello@cynite.tech";
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    const status = form.querySelector(".form-status");
    if (status) {
      status.hidden = false;
      status.textContent = form.dataset.successMessage || "Your email app should open with the message ready to send.";
    }
  });
});

const motionTargets = document.querySelectorAll(
  ".impact-intro, .stat-card, .manifesto-inner > *, .product-copy, .portrait-card, .features-heading > *, .feature-card, .workspace-copy, .app-scene, .belief-content > *, .footer-brand-block, .footer-column, .page-hero-content > *, .section-heading > *, .content-card, .price-card, .contact-item, .contact-form, .download-card, .cta-band-content > *, .legal-meta, .legal-callout"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (motionTargets.length && "IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  const siblingPositions = new Map();
  motionTargets.forEach((element) => {
    const parent = element.parentElement;
    const position = siblingPositions.get(parent) ?? 0;
    siblingPositions.set(parent, position + 1);
    element.dataset.reveal = element.matches(".portrait-card, .app-scene") ? "fade" : "up";
    element.style.setProperty("--reveal-delay", `${Math.min(position * 90, 360)}ms`);
    revealObserver.observe(element);
  });

  document.documentElement.classList.add("js-motion");
}