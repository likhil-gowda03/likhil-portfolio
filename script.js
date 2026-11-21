// ========================================
// Backend API URL — change this when deploying to production
// Example: "https://your-backend.onrender.com"
// ========================================
const API_BASE_URL = "https://portfolio-backend-6ixs.onrender.com";

// ========================================
// Utility: Throttle function for scroll performance
// ========================================
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// ========================================
// Navigation
// ========================================
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Toggle mobile menu
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
  const isExpanded = hamburger.classList.contains("active");
  hamburger.setAttribute("aria-expanded", isExpanded);
});

// Keyboard accessibility for hamburger
hamburger.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    hamburger.click();
  }
});

// Close menu when clicking a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Active link on scroll
window.addEventListener(
  "scroll",
  throttle(() => {
    let current = "";
    const sections = document.querySelectorAll("section[id]");

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }, 100),
);

// ========================================
// Navbar background on scroll
// ========================================
const navbar = document.querySelector(".navbar");

window.addEventListener(
  "scroll",
  throttle(() => {
    if (window.scrollY > 50) {
      navbar.style.background = "rgba(15, 23, 42, 0.98)";
      navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
    } else {
      navbar.style.background = "rgba(15, 23, 42, 0.95)";
      navbar.style.boxShadow = "none";
    }
  }, 100),
);

// ========================================
// Scroll animations
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate");
    }
  });
}, observerOptions);

// Observe elements for animation
document
  .querySelectorAll(
    ".skill-category, .project-card, .timeline-item, .education-card, .info-card",
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// Add animate class styles
const style = document.createElement("style");
style.textContent = `
    .animate {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ========================================
// Counter animation for stats
// ========================================
const counters = document.querySelectorAll(".stat-number");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute("data-count"));
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

function animateCounter(element, target) {
  let count = 0;
  const increment = target / 50;
  const duration = 2000;
  const stepTime = duration / 50;

  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(count) + "+";
    }
  }, stepTime);
}

// ========================================
// Contact form handling
// ========================================
const contactForm = document.getElementById("contactForm");

// Form field validation
function validateField(input) {
  const formGroup = input.closest(".form-group");
  let errorMsg = formGroup.querySelector(".error-message");
  const fieldName = input.name.charAt(0).toUpperCase() + input.name.slice(1);

  if (!input.value.trim()) {
    formGroup.classList.add("error");
    if (!errorMsg) {
      errorMsg = document.createElement("span");
      errorMsg.className = "error-message";
      formGroup.appendChild(errorMsg);
    }
    errorMsg.textContent = `${fieldName} is required`;
    return false;
  }

  if (
    input.type === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)
  ) {
    formGroup.classList.add("error");
    if (!errorMsg) {
      errorMsg = document.createElement("span");
      errorMsg.className = "error-message";
      formGroup.appendChild(errorMsg);
    }
    errorMsg.textContent = "Please enter a valid email address";
    return false;
  }

  formGroup.classList.remove("error");
  if (errorMsg) errorMsg.remove();
  return true;
}

// Live validation on blur and input
contactForm.querySelectorAll("input, textarea").forEach((input) => {
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.closest(".form-group").classList.contains("error")) {
      validateField(input);
    }
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Validate all fields
  const inputs = contactForm.querySelectorAll("input, textarea");
  let isValid = true;
  inputs.forEach((input) => {
    if (!validateField(input)) isValid = false;
  });

  if (!isValid) return;

  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  const btn = contactForm.querySelector("button");
  const originalText = btn.innerHTML;

  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;

  // Send form data to Spring Boot backend
  fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then((response) =>
      response.json().then((body) => ({ ok: response.ok, body })),
    )
    .then(({ ok, body }) => {
      if (ok) {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background =
          "linear-gradient(135deg, #10b981 0%, #059669 100%)";

        setTimeout(() => {
          contactForm.reset();
          btn.innerHTML = originalText;
          btn.style.background = "";
          btn.disabled = false;
        }, 2000);
      } else {
        btn.innerHTML = '<i class="fas fa-times"></i> Failed to Send';
        btn.style.background =
          "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = "";
          btn.disabled = false;
        }, 2000);
      }
    })
    .catch(() => {
      btn.innerHTML = '<i class="fas fa-times"></i> Server Offline';
      btn.style.background =
        "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = "";
        btn.disabled = false;
      }, 2000);
    });
});

// ========================================
// Smooth scroll for anchor links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ========================================
// Typing effect for hero title (optional enhancement)
// ========================================
const heroTitle = document.querySelector(".hero-title");
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = "";
  heroTitle.style.borderRight = "3px solid var(--primary-color)";

  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    } else {
      setTimeout(() => {
        heroTitle.style.borderRight = "none";
      }, 1000);
    }
  };

  // Start typing after a delay
  setTimeout(typeWriter, 1000);
}

// ========================================
// Project card hover effect enhancement
// ========================================
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// ========================================
// Skill item hover sound effect (optional)
// ========================================
document.querySelectorAll(".skill-item").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.1)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
  });
});

// ========================================
// Console greeting
// ========================================
console.log(
  "%c👋 Welcome to Likhil's Portfolio!",
  "font-size: 20px; font-weight: bold; color: #6366f1;",
);
console.log(
  "%cBuilt with ❤️ using HTML, CSS & JavaScript",
  "font-size: 14px; color: #94a3b8;",
);

// ========================================
// Page Loader
// ========================================
window.addEventListener("load", () => {
  const pageLoader = document.getElementById("pageLoader");
  if (pageLoader) {
    setTimeout(() => {
      pageLoader.classList.add("hidden");
      document.body.style.overflow = "auto";
    }, 800);
  }
});

// Prevent scrolling while page is loading
document.body.style.overflow = "hidden";

// ========================================
// Back to Top Button
// ========================================
const backToTopBtn = document.getElementById("backToTop");

const handleBackToTopVisibility = () => {
  if (!backToTopBtn) return;

  if (window.scrollY > 500) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
};

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

window.addEventListener("scroll", throttle(handleBackToTopVisibility, 100));

// Initial check
handleBackToTopVisibility();

// ========================================
// Certification card animations
// ========================================
const certificationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

document.querySelectorAll(".certification-card").forEach((card, index) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
  certificationObserver.observe(card);
});

// ========================================
// Resume Modal
// ========================================
const resumeBtn = document.getElementById("resumeBtn");
const resumeModal = document.getElementById("resumeModal");
const resumeClose = document.querySelector(".resume-modal-close");
const resumeOverlay = document.querySelector(".resume-modal-overlay");

// Open modal
resumeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  resumeModal.classList.add("active");
  document.body.style.overflow = "hidden";
});

// Close modal function
function closeResumeModal() {
  resumeModal.classList.remove("active");
  document.body.style.overflow = "";
}

// Close on X button click
resumeClose.addEventListener("click", closeResumeModal);

// Close on overlay click
resumeOverlay.addEventListener("click", closeResumeModal);

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resumeModal.classList.contains("active")) {
    closeResumeModal();
  }
});
