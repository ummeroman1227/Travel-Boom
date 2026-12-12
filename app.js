const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".page-section");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const targetId = link.dataset.section;

    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");

    sections.forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });
  });
});

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const sender = document.getElementById("contact-name").value.trim();
    contactStatus.textContent = `Thanks, ${sender}! Your message has been noted.`;
    contactForm.reset();
  });
}
