const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const progressBar = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const year = document.getElementById("year");

if (year) year.textContent = new Date().getFullYear();

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  siteNav?.classList.toggle("open", !expanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  });
});

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  backToTop?.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelector(".copy-email")?.addEventListener("click", async (event) => {
  const email = event.currentTarget.dataset.email;
  const feedback = document.querySelector(".copy-feedback");
  try {
    await navigator.clipboard.writeText(email);
    if (feedback) feedback.textContent = "Email address copied to clipboard.";
  } catch {
    if (feedback) feedback.textContent = `Email: ${email}`;
  }
});

const projectFilterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

projectFilterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter || "all";

    projectFilterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      const categories = card.dataset.category || "";
      card.hidden = selectedFilter !== "all" && !categories.split(" ").includes(selectedFilter);
    });
  });

  const certificateLightbox = document.createElement("div");
  certificateLightbox.className = "certificate-lightbox";
  certificateLightbox.setAttribute("role", "dialog");
  certificateLightbox.setAttribute("aria-modal", "true");
  certificateLightbox.setAttribute("aria-label", "Certificate preview");
  certificateLightbox.hidden = true;
  certificateLightbox.innerHTML = `
    <button class="certificate-lightbox-close" type="button" aria-label="Close certificate preview">×</button>
    <img class="certificate-lightbox-image" src="" alt="">
    <p class="certificate-lightbox-caption"></p>
  `;
  document.body.appendChild(certificateLightbox);

  const certificateLightboxImage = certificateLightbox.querySelector(".certificate-lightbox-image");
  const certificateLightboxCaption = certificateLightbox.querySelector(".certificate-lightbox-caption");
  const certificateLightboxClose = certificateLightbox.querySelector(".certificate-lightbox-close");

  function closeCertificateLightbox() {
    certificateLightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    certificateLightboxImage.src = "";
    certificateLightboxImage.alt = "";
  }

  document.querySelectorAll(".certificate-thumbnail").forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      certificateLightboxImage.src = thumbnail.dataset.image;
      certificateLightboxImage.alt = thumbnail.dataset.title || "Certificate preview";
      certificateLightboxCaption.textContent = thumbnail.dataset.title || "";
      certificateLightbox.hidden = false;
      document.body.classList.add("no-scroll");
      certificateLightboxClose.focus();
    });
  });

  certificateLightboxClose.addEventListener("click", closeCertificateLightbox);
  certificateLightbox.addEventListener("click", (event) => {
    if (event.target === certificateLightbox) closeCertificateLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !certificateLightbox.hidden) closeCertificateLightbox();
  });
});
