const loader = document.querySelector("#loader");
const loaderCount = document.querySelector("#loader-count");
const loaderProgress = document.querySelector("#loader-progress");
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const progressBar = document.querySelector("#scroll-progress");
const heroVisual = document.querySelector("#hero-visual");
const portrait = heroVisual?.querySelector(".portrait-frame");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function finishLoading() {
  loader?.classList.add("loader-done");
  loader?.setAttribute("aria-hidden", "true");
}

if (loader && loaderCount && loaderProgress) {
  if (reducedMotion) {
    loaderCount.textContent = "100";
    loaderProgress.style.transform = "scaleX(1)";
    finishLoading();
  } else {
    const startedAt = performance.now();
    const duration = 1100;

    function updateLoader(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      loaderCount.textContent = String(Math.round(easedProgress * 100));
      loaderProgress.style.transform = `scaleX(${easedProgress})`;

      if (progress < 1) {
        requestAnimationFrame(updateLoader);
      } else {
        window.setTimeout(finishLoading, 180);
      }
    }

    requestAnimationFrame(updateLoader);
  }
}

function setMenuOpen(isOpen) {
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  menuToggle?.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  navigation?.classList.toggle("nav-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

function updateScrollProgress() {
  if (!progressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  progressBar.style.transform = `scaleX(${progress})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

if (heroVisual && portrait && !reducedMotion) {
  heroVisual.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    portrait.style.transform = "";
  });
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());
