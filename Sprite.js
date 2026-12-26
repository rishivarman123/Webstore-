
const modal = document.getElementById("purchaseModal");
const modalTitle = document.getElementById("modalTitle");
const contactSeller = document.getElementById("contactSeller");
const upiId = "rm2071712@okhdfcbank";

// Change this email address to your real business contact email before publishing.
const sellerEmail = "hello@example.com";

document.getElementById("year").textContent = new Date().getFullYear();
contactSeller.href = `mailto:${sellerEmail}?subject=${encodeURIComponent("Website purchase enquiry")}`;

function openPurchase(product) {
  modalTitle.textContent = product;
  contactSeller.href = `mailto:${sellerEmail}?subject=${encodeURIComponent("Enquiry: " + product)}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closePurchase() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".buy-btn").forEach(button => {
  button.addEventListener("click", () => openPurchase(button.dataset.product));
});

document.getElementById("closeModal").addEventListener("click", closePurchase);
document.getElementById("doneButton").addEventListener("click", closePurchase);

modal.addEventListener("click", event => {
  if (event.target === modal) closePurchase();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePurchase();
});

document.getElementById("copyUpi").addEventListener("click", async () => {
  const status = document.getElementById("copyStatus");

  try {
    await navigator.clipboard.writeText(upiId);
    status.textContent = "UPI ID copied.";
  } catch {
    status.textContent = "Copy unavailable here. Please copy the UPI ID shown above.";
  }
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});

nav.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

function toggleDesignMenu() {
  document.getElementById("designMenu")
    .classList.toggle("active");
}

function filterDesigns(category) {
  document.querySelectorAll(".design-card").forEach(card => {
    card.style.display =
      category === "all" ||
      card.dataset.category === category
        ? "block" : "none";
  });

  document.getElementById("designMenu")
    .classList.remove("active");
}

function changePreviewFont() {
  const font = document.getElementById("fontSelector").value;

  document.querySelectorAll(".preview").forEach(preview => {
    preview.style.fontFamily = font;
  });
}

function selectDesign(name) {
  alert("Selected design: " + name +
    "\nFull website preview and purchase can be connected here.");
}
