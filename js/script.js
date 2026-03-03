// Navbar scroll shadow effect
const nav = document.getElementById("nav");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 30) {
      nav.classList.add("sc");
    } else {
      nav.classList.remove("sc");
    }
  },
  { passive: true },
);

// Mobile navigation toggle
function toggleNav() {
  const mobileNav = document.getElementById("mn");
  mobileNav.classList.toggle("open");
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("on");
        // Stop observing once animation has triggered
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 },
);

document.querySelectorAll(".rv, .rvl, .rvr").forEach((el) => {
  revealObserver.observe(el);
});

document.addEventListener("DOMContentLoaded", () => {
  const heroElements = document.querySelectorAll(
    "#hero .hero-content > *, #hero .himgw",
  );

  heroElements.forEach((el, i) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroElements.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
  });
});
