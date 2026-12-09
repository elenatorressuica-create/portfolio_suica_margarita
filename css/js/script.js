// ¿Por qué el pingüino no usa CSS? Porque ya viene de smoking.

const menuButton = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menú");
      navigation.classList.remove("is-open");
    }
  });
}

const gallery = document.querySelector("#gallery");
const filterButtons = document.querySelectorAll(".filter-button");
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

let activeFilter = "all";

function getVisibleItems() {
  return galleryItems.filter((item) => !item.hidden);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    galleryItems.forEach((item) => {
      item.hidden = activeFilter !== "all" && item.dataset.category !== activeFilter;
    });
  });
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxPrevious = document.querySelector(".lightbox-prev");
const lightboxNext = document.querySelector(".lightbox-next");
let lightboxItems = [];
let currentImageIndex = 0;

function showLightboxImage(index) {
  if (!lightboxImage || !lightboxCaption || lightboxItems.length === 0) {
    return;
  }

  currentImageIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[currentImageIndex];
  const image = item.querySelector("img");
  const category = item.dataset.category || "Fotografía";
  const filename = item.querySelector("figcaption span:last-child")?.textContent || "";

  if (!image) {
    return;
  }

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = `${category.replace("-", " ")} · ${filename}`;
}

if (gallery && lightbox) {
  gallery.addEventListener("click", (event) => {
    const openButton = event.target instanceof Element
      ? event.target.closest(".gallery-open")
      : null;

    if (!openButton) {
      return;
    }

    lightboxItems = getVisibleItems();
    const selectedItem = openButton.closest(".gallery-item");
    currentImageIndex = lightboxItems.indexOf(selectedItem);

    if (currentImageIndex < 0) {
      return;
    }

    showLightboxImage(currentImageIndex);
    lightbox.showModal();
  });

  lightboxClose?.addEventListener("click", () => lightbox.close());
  lightboxPrevious?.addEventListener("click", () => showLightboxImage(currentImageIndex - 1));
  lightboxNext?.addEventListener("click", () => showLightboxImage(currentImageIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showLightboxImage(currentImageIndex - 1);
    } else if (event.key === "ArrowRight") {
      showLightboxImage(currentImageIndex + 1);
    }
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    formStatus.textContent = "Los datos son válidos. El portfolio todavía no tiene configurado un medio para enviar el mensaje.";
  });
}

const revealElements = document.querySelectorAll(".reveal");
document.documentElement.classList.add("js");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
