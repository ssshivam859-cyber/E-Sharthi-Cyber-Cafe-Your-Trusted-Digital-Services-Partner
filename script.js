// E-Sharthi Cyber Cafe — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) lucide.createIcons();
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      if (window.lucide) lucide.createIcons();
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = '<i data-lucide="menu"></i>'; if (window.lucide) lucide.createIcons();
    }));
  }

  // Search filters all service cards without hiding category headings unnecessarily.
  const search = document.getElementById("serviceSearch");
  if (search) {
    const cards = [...document.querySelectorAll(".searchable")];
    const count = document.getElementById("searchCount");
    const categories = [...document.querySelectorAll(".service-category")];
    const update = () => {
      const term = search.value.trim().toLowerCase(); let visible = 0;
      cards.forEach(card => {
        const match = !term || (card.innerText + " " + (card.dataset.search || "")).toLowerCase().includes(term);
        card.hidden = !match; if (match) visible++;
      });
      categories.forEach(section => section.hidden = !section.querySelector(".searchable:not([hidden])"));
      count.textContent = `${visible} service${visible === 1 ? "" : "s"} found`;
    };
    search.addEventListener("input", update);
  }

  document.querySelectorAll(".wa-service").forEach(link => {
    const title = link.closest(".service-card")?.querySelector("h3")?.textContent || "a service";
    link.href = `https://wa.me/919891907493?text=${encodeURIComponent("Hello E-Sharthi Cyber Cafe, I would like to enquire about " + title + ". Please share the details.")}`;
    link.target = "_blank"; link.rel = "noopener";
  });

  const form = document.getElementById("enquiryForm");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    if (!form.reportValidity()) { feedback.textContent = "Please check the required fields and try again."; feedback.className = "form-feedback error"; return; }
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();
    if (!/^[6-9]\d{9}$/.test(phone)) { feedback.textContent = "Please enter a valid 10-digit Indian mobile number."; feedback.className = "form-feedback error"; return; }
    const body = `Hello E-Sharthi Cyber Cafe,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message)}%0A%0AI have not included any OTP, password, PIN or sensitive document details.`;
    feedback.textContent = "Your enquiry is ready. WhatsApp will open so you can review and send it.";
    feedback.className = "form-feedback success";
    window.open(`https://wa.me/919891907493?text=${body}`, "_blank", "noopener");
  });
});