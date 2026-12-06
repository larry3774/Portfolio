const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.querySelector("#year").textContent =
  new Date().getFullYear();

const revealElements = document.querySelectorAll(
  ".hero-content, .hero-card, #about, #skills, #projects, #contact"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

emailjs.init({
  publicKey: "M5nM_Zzcv8noSCQ3o",
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please complete all fields.";
    return;
  }

  formStatus.textContent = "Sending message...";

  try {
    await emailjs.send(
      "service_acxmrmr",
      "template_68nrgsj",
      {
        from_name: name,
        from_email: email,
        message: message,
      }
    );

    formStatus.textContent =
      "Message sent successfully! Thank you.";

    contactForm.reset();

  } catch (error) {
    console.error("Email error:", error);

    formStatus.textContent =
      "Message could not be sent. Please try again.";
  }
});









