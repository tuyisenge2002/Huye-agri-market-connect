document.addEventListener("DOMContentLoaded", () => {
  // 0. Rotate the homepage hero copy
  const heroCopy = document.getElementById("hero-copy");
  const heroHeading = document.getElementById("hero-heading");
  const heroDescription = document.getElementById("hero-description");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (heroCopy && heroHeading && heroDescription && !prefersReducedMotion.matches) {
    const heroMessages = [
      {
        heading: "Connecting Huye Farmers Directly to Local Buyers",
        description: "Fair farm-gate prices, reduced post-harvest waste, and fresh produce from Huye sectors to your table."
      },
      {
        heading: "Fresh Huye Harvests, Closer to Home",
        description: "Discover locally grown fruits, vegetables, and grains from farmers across Huye."
      },
      {
        heading: "A Better Market for Huye Farmers",
        description: "Find fair prices, reach local buyers, and reserve fresh produce with ease."
      }
    ];
    let activeMessage = 0;

    window.setInterval(() => {
      activeMessage = (activeMessage + 1) % heroMessages.length;
      heroCopy.classList.remove("is-changing");
      heroHeading.textContent = heroMessages[activeMessage].heading;
      heroDescription.textContent = heroMessages[activeMessage].description;
      void heroCopy.offsetWidth;
      heroCopy.classList.add("is-changing");
    }, 5000);
  }

  // 1. Search and Category Filter for Produce Table
  const searchCrop = document.getElementById("searchCrop");
  const filterCategory = document.getElementById("filterCategory");
  const rows = document.querySelectorAll("#produceTable tbody tr");

  function filterProduce() {
    if (!searchCrop || !filterCategory || rows.length === 0) return;

    const query = searchCrop.value.trim().toLowerCase();
    const category = filterCategory.value;

    rows.forEach((row) => {
      const rowText = row.textContent.toLowerCase();
      const rowCategory = row.getAttribute("data-category");
      const matchesSearch = rowText.includes(query);
      const matchesCategory = category === "all" || rowCategory === category;

      row.style.display = matchesSearch && matchesCategory ? "" : "none";
    });
  }

  if (searchCrop && filterCategory) {
    searchCrop.addEventListener("input", filterProduce);
    filterCategory.addEventListener("change", filterProduce);
  }

  document.querySelectorAll("[data-filter-category]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!filterCategory) return;

      filterCategory.value = button.getAttribute("data-filter-category");
      filterProduce();
      document.getElementById("market")?.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    });
  });

  // 2. Dynamic Order Total Calculator & Reservation Form Validation
  const cropChoice = document.getElementById("cropChoice");
  const kgAmount = document.getElementById("kgAmount");
  const totalPrice = document.getElementById("totalPrice");
  const orderForm = document.getElementById("orderForm");
  const orderFeedback = document.getElementById("orderFeedback");

  function updateTotal() {
    if (!cropChoice || !kgAmount || !totalPrice) return;
    const selectedOption = cropChoice.options[cropChoice.selectedIndex];
    const pricePerKg = Number(selectedOption?.getAttribute("data-price")) || 0;
    const kg = Number(kgAmount.value) || 0;
    const total = pricePerKg * kg;
    totalPrice.textContent = `${total.toLocaleString()} RWF`;
  }

  if (cropChoice && kgAmount) {
    cropChoice.addEventListener("change", updateTotal);
    kgAmount.addEventListener("input", updateTotal);
  }

  if (orderForm && orderFeedback) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const buyerName = document.getElementById("buyerName").value.trim();
      const buyerPhone = document.getElementById("buyerPhone").value.trim();
      const crop = cropChoice.value;
      const kg = Number(kgAmount.value);

      orderFeedback.classList.remove("hidden", "success", "error");

      if (!buyerName || !buyerPhone || !crop || !kg || kg <= 0) {
        orderFeedback.textContent = "Please fill in all required fields and enter a valid quantity in kg.";
        orderFeedback.classList.add("error");
        return;
      }

      if (buyerPhone.replace(/\D/g, "").length < 10) {
        orderFeedback.textContent = "Please enter a valid phone number (at least 10 digits).";
        orderFeedback.classList.add("error");
        return;
      }

      const whatsappMessage = [
        "Produce reservation request",
        `Name: ${buyerName}`,
        `Customer phone: ${buyerPhone}`,
        `Produce: ${crop}`,
        `Quantity: ${kg} kg`,
        `Estimated total: ${totalPrice.textContent}`
      ].join("\n");
      const whatsappUrl = `https://wa.me/250783939718?text=${encodeURIComponent(whatsappMessage)}`;
      const whatsappLink = document.createElement("a");
      whatsappLink.href = whatsappUrl;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
      whatsappLink.textContent = "Open WhatsApp";

      orderFeedback.replaceChildren(
        document.createTextNode("Review your booking in WhatsApp, then tap Send to submit. "),
        whatsappLink
      );
      orderFeedback.classList.add("success");

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 3. Contact Form Validation & Confirmation
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const emailInput = document.getElementById("contactEmail");
      const email = emailInput.value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      contactFeedback.classList.remove("hidden", "success", "error", "pending");

      if (!name || !email || !message) {
        contactFeedback.textContent = "Please complete all fields before sending your message.";
        contactFeedback.classList.add("error");
        return;
      }

      if (!emailInput.validity.valid) {
        contactFeedback.textContent = "Please enter a valid email address.";
        contactFeedback.classList.add("error");
        return;
      }

      const subject = encodeURIComponent(`Website feedback from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply email: ${email}`);
      const whatsappMessage = encodeURIComponent(
        `Website contact message\nName: ${name}\nEmail: ${email}\n\n${message}`
      );
      const emailLink = document.createElement("a");
      emailLink.href = `mailto:mauricetuyisenge49@gmail.com?subject=${subject}&body=${body}`;
      emailLink.textContent = "Send by email";

      const whatsappLink = document.createElement("a");
      whatsappLink.href = `https://wa.me/250783939718?text=${whatsappMessage}`;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
      whatsappLink.textContent = "Send by WhatsApp";

      contactFeedback.replaceChildren(
        document.createTextNode("Choose either option or both. Nothing is sent until you tap Send in the selected app(s): "),
        emailLink,
        document.createTextNode(" | "),
        whatsappLink
      );
      contactFeedback.classList.add("pending");
    });
  }
});
