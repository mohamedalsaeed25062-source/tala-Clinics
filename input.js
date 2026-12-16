"use strict";

const MENU_ITEMS = [
  {
    name: "Mediterranean Greek Salad",
    price: "$14.00",
    category: "salads",
    description:
      "Crisp romaine lettuce, cherry tomatoes, cucumber, Kalamata olives, red onion rings, and marinated feta cheese with oregano vinaigrette.",
    image: "food1.png",
  },
  {
    name: "Crispy Sweet Potato Fritters",
    price: "$12.00",
    category: "salads",
    description:
      "Golden shredded sweet potato nests fried crisp and served with fresh garden basil and smoky roasted pepper dipping sauce.",
    image: "food2.png",
  },
  {
    name: "Fresh Beetroot & Mint Elixir",
    price: "$9.00",
    category: "drinks",
    description:
      "Cold-pressed ruby beetroot blended with crisp green apple, fresh mint leaves, and a bright touch of lemon zest.",
    image: "food3.png",
  },
  {
    name: "Rosemary Grilled Lamb Chops",
    price: "$38.00",
    category: "mains",
    description:
      "Char-grilled prime lamb cutlets basted with garlic herb butter, fresh rosemary sprigs, and sweet roasted garlic bulbs.",
    image: "food4.png",
  },
  {
    name: "Artisan Glazed Donuts Box",
    price: "$11.00",
    category: "breakfast",
    description:
      "Freshly baked ring donuts finished with salted caramel drizzle, dark chocolate ganache, berry glaze, and festive sprinkles.",
    image: "food5.png",
  },
  {
    name: "Garden Margherita Flatbread",
    price: "$18.00",
    category: "mains",
    description:
      "Thin stone-baked crust topped with San Marzano tomatoes, melted mozzarella, red and yellow cherry tomatoes, and sweet basil.",
    image: "food6.png",
  },
  {
    name: "Pan-Seared Atlantic Salmon",
    price: "$34.00",
    category: "mains",
    description:
      "Crispy-skin salmon fillet over sauteed baby spinach and smooth puree, finished with fresh cucumber salsa and balsamic glaze.",
    image: "food7.jpeg",
  },
  {
    name: "Honey Banana Pancake Stack",
    price: "$13.00",
    category: "breakfast",
    description:
      "Fluffy buttermilk pancakes layered with ripe banana slices, toasted almond flakes, fresh mint, and pure wildflower honey.",
    image: "food8.jpeg",
  },
  {
    name: "Brioche Berry French Toast",
    price: "$14.00",
    category: "breakfast",
    description:
      "Thick-cut caramelized brioche topped with fresh blueberries, banana medallions, powdered sugar, and warm maple syrup.",
    image: "food9.jpeg",
  },
  {
    name: "Avocado & Chickpea Buddha Bowl",
    price: "$16.00",
    category: "salads",
    description:
      "Nourishing bowl of sliced avocado, roasted sweet potato cubes, spiced chickpeas, red cabbage, cherry tomatoes, and tahini dressing.",
    image: "food10.jpeg",
  },
  {
    name: "Herb-Roasted Prime Cutlet",
    price: "$32.00",
    category: "mains",
    description:
      "Juicy pan-seared chop glazed in herb jus, paired with caramelized golden potatoes, tender broccolini, and crisp greens.",
    image: "food11.jpeg",
  },
  {
    name: "Wood-Fired Pepperoni Pizza",
    price: "$22.00",
    category: "mains",
    description:
      "Hand-tossed artisan dough baked with bubbling mozzarella, smoky beef pepperoni, roasted red peppers, and fresh basil.",
    image: "food12.jpeg",
  },
];

function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navbar = document.getElementById("navbar");

  if (!navToggle || !navLinks || !navbar) return;

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navLinks.classList.contains("open");
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

function initOffersSlider() {
  const slider = document.getElementById("offersSlider");
  const track = document.getElementById("offersTrack");
  const prevBtn = document.getElementById("offerPrev");
  const nextBtn = document.getElementById("offerNext");
  const dotsContainer = document.getElementById("offerDots");

  if (!slider || !track || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = Array.from(track.children);
  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoSlideTimer = null;

  dotsContainer.innerHTML = "";
  const dots = slides.map((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `View offer ${idx + 1}`);
    dot.addEventListener("click", () => {
      goToSlide(idx);
      restartAutoSlide();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      const isActive = idx === currentIndex;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  }

  function goToSlide(targetIndex) {
    currentIndex = (targetIndex + slides.length) % slides.length;
    updateSlider();
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = window.setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (autoSlideTimer !== null) {
      window.clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function restartAutoSlide() {
    startAutoSlide();
  }

  prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    restartAutoSlide();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    restartAutoSlide();
  });

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
  slider.addEventListener("focusin", stopAutoSlide);
  slider.addEventListener("focusout", startAutoSlide);

  updateSlider();
  startAutoSlide();
}

function createMenuCard(item) {
  const article = document.createElement("article");
  article.className = "menu-item";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "menu-item-body";

  const header = document.createElement("div");
  header.className = "menu-item-header";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const price = document.createElement("span");
  price.className = "menu-item-price";
  price.textContent = item.price;

  header.append(title, price);

  const desc = document.createElement("p");
  desc.textContent = item.description;

  body.append(header, desc);
  article.append(img, body);

  return article;
}

function initMenuSection() {
  const menuGrid = document.getElementById("menuGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!menuGrid) return;

  function renderMenu(category) {
    const filtered =
      category === "all"
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === category);

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => fragment.appendChild(createMenuCard(item)));
    menuGrid.replaceChildren(fragment);
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      renderMenu(button.dataset.category || "all");
    });
  });

  renderMenu("all");
}

function initGalleryLightbox() {
  const galleryImages = Array.from(document.querySelectorAll(".gallery-card img"));
  const viewer = document.getElementById("imageViewer");
  const bigImage = document.getElementById("bigImage");
  const caption = document.getElementById("viewerCaption");
  const closeBtn = document.getElementById("viewerClose");
  const prevBtn = document.getElementById("viewerPrev");
  const nextBtn = document.getElementById("viewerNext");

  if (
    galleryImages.length === 0 ||
    !viewer ||
    !bigImage ||
    !caption ||
    !closeBtn ||
    !prevBtn ||
    !nextBtn
  ) {
    return;
  }

  let currentIndex = 0;

  function showImage(index) {
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const selected = galleryImages[currentIndex];
    bigImage.src = selected.src;
    bigImage.alt = selected.alt;
    caption.textContent = `${currentIndex + 1} / ${galleryImages.length} — ${selected.alt}`;
  }

  function openViewer(index) {
    showImage(index);
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeViewer() {
    viewer.hidden = true;
    document.body.style.overflow = "";
  }

  galleryImages.forEach((img, index) => {
    const card = img.closest(".gallery-card");
    if (card) {
      card.addEventListener("click", () => openViewer(index));
    }
  });

  closeBtn.addEventListener("click", closeViewer);
  prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
  nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (viewer.hidden) return;
    if (event.key === "Escape") {
      closeViewer();
    } else if (event.key === "ArrowLeft") {
      showImage(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      showImage(currentIndex + 1);
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("formStatus");

  if (!form || !fullNameInput || !emailInput || !subjectInput || !messageInput || !formStatus) {
    return;
  }

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, message) {
    const errorEl = input.nextElementSibling;
    if (errorEl) {
      errorEl.textContent = message;
    }
    input.classList.toggle("input-error", Boolean(message));
  }

  function validateField(input) {
    const value = input.value.trim();

    if (input === fullNameInput) {
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      if (value.length > 60) return "Name must be 60 characters or fewer.";
    } else if (input === emailInput) {
      if (!value) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address.";
    } else if (input === subjectInput) {
      if (!value) return "Please enter a subject or booking request.";
      if (value.length < 3) return "Subject must be at least 3 characters.";
      if (value.length > 100) return "Subject must be 100 characters or fewer.";
    } else if (input === messageInput) {
      if (!value) return "Please enter your message.";
      if (value.length < 10) return "Message must be at least 10 characters.";
      const wordCount = value.split(/\s+/).length;
      if (wordCount > 150) return "Message must not exceed 150 words.";
    }

    return "";
  }

  const fields = [fullNameInput, emailInput, subjectInput, messageInput];

  fields.forEach((field) => {
    field.addEventListener("input", () => {
      formStatus.hidden = true;
      const errorMsg = validateField(field);
      if (field.classList.contains("input-error") || field.value.trim() !== "") {
        setFieldError(field, errorMsg);
      } else {
        setFieldError(field, "");
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidField = null;

    fields.forEach((field) => {
      const errorMsg = validateField(field);
      setFieldError(field, errorMsg);
      if (errorMsg && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      formStatus.hidden = true;
      return;
    }

    const visitorName = fullNameInput.value.trim();
    formStatus.textContent = `Thank you, ${visitorName}! Your request has been received. Our team in Mansoura will contact you shortly.`;
    formStatus.hidden = false;
    form.reset();
    fields.forEach((field) => setFieldError(field, ""));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initOffersSlider();
  initMenuSection();
  initGalleryLightbox();
  initContactForm();
});
