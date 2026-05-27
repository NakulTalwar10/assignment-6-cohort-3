// Best Seller Swiper
const bestSellerSwiper = new Swiper(".best-seller-swiper", {
  slidesPerView: 1.05,
  spaceBetween: 12,
  grabCursor: true,
  watchOverflow: true,
  keyboard: {
    enabled: true,
  },
  breakpoints: {
    400: {
      slidesPerView: 1.15,
      spaceBetween: 14,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    900: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    1280: {
      slidesPerView: 4,
      spaceBetween: 28,
    },
  },
  pagination: {
    el: ".best-seller-pagination",
    clickable: true,
  },
  navigation: {
    prevEl: ".best-seller-prev",
    nextEl: ".best-seller-next",
  },
});

// Mobile Menu
const mobileMenuButton = document.querySelector("#mobileMenuButton");
const mobileMenuClose = document.querySelector("#mobileMenuClose");
const mobileMenuDrawer = document.querySelector("#mobileMenuDrawer");
const mobileMenuOverlay = document.querySelector("#mobileMenuOverlay");
const mobileMenuLinks = document.querySelectorAll("[data-mobile-menu-link]");
const compactNavQuery = window.matchMedia("(max-width: 1020px)");
const drawerOpenClasses = ["translate-x-0"];
const drawerClosedClasses = ["-translate-x-full"];
const overlayOpenClasses = ["opacity-100", "pointer-events-auto"];
const overlayClosedClasses = ["opacity-0", "pointer-events-none"];

const setMobileMenuOpen = (isOpen) => {
  if (!mobileMenuButton || !mobileMenuDrawer || !mobileMenuOverlay) {
    return;
  }

  mobileMenuDrawer.classList.remove(
    ...(isOpen ? drawerClosedClasses : drawerOpenClasses),
  );
  mobileMenuDrawer.classList.add(
    ...(isOpen ? drawerOpenClasses : drawerClosedClasses),
  );
  mobileMenuOverlay.classList.remove(
    ...(isOpen ? overlayClosedClasses : overlayOpenClasses),
  );
  mobileMenuOverlay.classList.add(
    ...(isOpen ? overlayOpenClasses : overlayClosedClasses),
  );

  mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
  mobileMenuDrawer.setAttribute("aria-hidden", String(!isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
};

mobileMenuButton?.addEventListener("click", () => {
  const shouldOpen =
    mobileMenuButton.getAttribute("aria-expanded") !== "true";
  setMobileMenuOpen(shouldOpen);
});
mobileMenuClose?.addEventListener("click", () => setMobileMenuOpen(false));
mobileMenuOverlay?.addEventListener("click", () => setMobileMenuOpen(false));
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileMenuOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMobileMenuOpen(false);
});
compactNavQuery.addEventListener("change", () => setMobileMenuOpen(false));

// Nav Dropdowns
const navGroups = document.querySelectorAll(".nav-group");
const hiddenDropdownClasses = ["invisible", "translate-y-2", "opacity-0"];
const visibleDropdownClasses = ["visible", "translate-y-0", "opacity-100"];

const closeDropdown = (group) => {
  const dropdown = group.querySelector(".dropdown-menu");
  const arrow = group.querySelector(".nav-arrow");
  if (!dropdown || !arrow) return;

  dropdown.classList.remove(...visibleDropdownClasses);
  dropdown.classList.add(...hiddenDropdownClasses);
  arrow.classList.remove("rotate-180");
  group.dataset.open = "false";
};

const openDropdown = (group) => {
  const dropdown = group.querySelector(".dropdown-menu");
  const arrow = group.querySelector(".nav-arrow");
  if (!dropdown || !arrow) return;

  dropdown.classList.remove(...hiddenDropdownClasses);
  dropdown.classList.add(...visibleDropdownClasses);
  arrow.classList.add("rotate-180");
  group.dataset.open = "true";
};

navGroups.forEach((group) => {
  const button = group.querySelector("button");

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const shouldOpen = group.dataset.open !== "true";

    navGroups.forEach(closeDropdown);
    if (shouldOpen) openDropdown(group);
  });
});

document.addEventListener("click", () => {
  navGroups.forEach(closeDropdown);
});

// Hero Carousel
const heroSlides = document.querySelectorAll(".hero-slide");
const prevSlide = document.querySelector("#prevSlide");
const nextSlide = document.querySelector("#nextSlide");
let activeSlide = 0;

const hiddenSlideClasses = ["opacity-0", "pointer-events-none", "scale-[1.015]"];
const visibleSlideClasses = ["opacity-100", "pointer-events-auto", "scale-100"];
const hiddenArrowClasses = ["opacity-0", "pointer-events-none", "scale-90"];
const visibleArrowClasses = ["opacity-100", "pointer-events-auto", "scale-100"];

const setArrowHidden = (arrow, isHidden) => {
  arrow.classList.remove(
    ...(isHidden ? visibleArrowClasses : hiddenArrowClasses),
  );
  arrow.classList.add(
    ...(isHidden ? hiddenArrowClasses : visibleArrowClasses),
  );
};

const showSlide = (index) => {
  activeSlide = Math.max(0, Math.min(index, heroSlides.length - 1));

  heroSlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;

    slide.classList.remove(
      ...(isActive ? hiddenSlideClasses : visibleSlideClasses),
    );
    slide.classList.add(
      ...(isActive ? visibleSlideClasses : hiddenSlideClasses),
    );
    slide.setAttribute("aria-hidden", isActive ? "false" : "true");
  });

  setArrowHidden(prevSlide, activeSlide === 0);
  setArrowHidden(nextSlide, activeSlide === heroSlides.length - 1);
};

prevSlide.addEventListener("click", () => showSlide(activeSlide - 1));
nextSlide.addEventListener("click", () => showSlide(activeSlide + 1));
showSlide(activeSlide);

// Sticky Nav on Scroll
const shippingBanner = document.querySelector("#shippingBanner");
const siteNav = document.querySelector("#siteNav");
const bannerHiddenClasses = ["-translate-y-full", "opacity-0", "pointer-events-none"];
const bannerVisibleClasses = ["translate-y-0", "opacity-100", "pointer-events-auto"];
const navRestingClasses = [
  "top-[52px]",
  "w-[min(1500px,calc(100vw-2.5rem))]",
  "max-[1020px]:w-[calc(100vw-1rem)]",
  "rounded-[18px]",
  "max-[1020px]:rounded-[14px]",
  "z-40",
  "shadow-[0_1px_0_rgba(35,33,31,0.12)]",
];
const navStuckClasses = [
  "top-0",
  "w-screen",
  "max-[1020px]:w-screen",
  "rounded-none",
  "max-[1020px]:rounded-none",
  "z-[60]",
  "border-t-0",
  "border-x-0",
  "shadow-[0_10px_28px_rgba(37,35,31,0.16)]",
];

const setClassState = (element, enabled, enabledClasses, disabledClasses) => {
  element.classList.remove(...(enabled ? disabledClasses : enabledClasses));
  element.classList.add(...(enabled ? enabledClasses : disabledClasses));
};

const updateStickyNav = () => {
  const hasScrolled = window.scrollY > 120;
  const restingTop = compactNavQuery.matches ? "44px" : "52px";
  siteNav.style.top = hasScrolled ? "0px" : restingTop;

  setClassState(shippingBanner, hasScrolled, bannerHiddenClasses, bannerVisibleClasses);
  setClassState(siteNav, hasScrolled, navStuckClasses, navRestingClasses);
};

// Origins 3D Parallax
const originsScene = document.querySelector("#originsScene");
const originsLayers = document.querySelectorAll(".origins-3d-layer");
let originsAnimationFrame = null;

const updateOriginsDepth = () => {
  if (!originsScene || !originsLayers.length) return;

  const rect = originsScene.getBoundingClientRect();
  const viewportHeight = window.innerHeight || 1;
  const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height);
  const clampedProgress = Math.max(0, Math.min(progress, 1));
  const motion = (clampedProgress - 0.5) * 2;

  originsLayers.forEach((layer) => {
    const depth = Number(layer.dataset.depth || 40);
    const translateY = motion * depth;
    const translateZ = Math.abs(motion) * depth * 0.8;
    const rotateX = motion * -12;
    const rotateY = motion * 6;
    const scale = 1 + Math.abs(motion) * 0.035;

    layer.style.transform = `translate3d(0, ${translateY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
  });

  originsAnimationFrame = null;
};

const requestOriginsDepthUpdate = () => {
  if (originsAnimationFrame) return;
  originsAnimationFrame = requestAnimationFrame(updateOriginsDepth);
};

// Reviews Swiper
const reviewsSwiper = new Swiper(".reviews-swiper", {
  slidesPerView: 1.15,
  spaceBetween: 14,
  grabCursor: true,
  pagination: {
    el: ".reviews-pagination",
    clickable: true,
  },
  navigation: {
    prevEl: ".reviews-prev",
    nextEl: ".reviews-next",
  },
  breakpoints: {
    480: {
      slidesPerView: 1.8,
      spaceBetween: 16,
    },
    640: {
      slidesPerView: 2.5,
      spaceBetween: 18,
    },
    900: {
      slidesPerView: 3.5,
      spaceBetween: 20,
    },
    1280: {
      slidesPerView: 4.5,
      spaceBetween: 24,
    },
  },
});

// Journal Swiper
const journalSwiper = new Swiper(".journal-swiper", {
  slidesPerView: 1.15,
  spaceBetween: 14,
  grabCursor: true,
  pagination: {
    el: ".journal-pagination",
    clickable: true,
  },
  navigation: {
    prevEl: ".journal-prev",
    nextEl: ".journal-next",
  },
  breakpoints: {
    480: {
      slidesPerView: 1.8,
      spaceBetween: 16,
    },
    640: {
      slidesPerView: 2.5,
      spaceBetween: 18,
    },
    900: {
      slidesPerView: 3.5,
      spaceBetween: 20,
    },
    1280: {
      slidesPerView: 4.5,
      spaceBetween: 24,
    },
  },
});

// Initialize
updateStickyNav();
updateOriginsDepth();
window.addEventListener("scroll", updateStickyNav, { passive: true });
window.addEventListener("scroll", requestOriginsDepthUpdate, { passive: true });
window.addEventListener("resize", updateStickyNav);
window.addEventListener("resize", requestOriginsDepthUpdate);
