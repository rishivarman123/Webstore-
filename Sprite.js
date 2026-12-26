

document.addEventListener("DOMContentLoaded", function () {

  // ELEMENTS
  const modal = document.getElementById("purchaseModal");
  const modalTitle = document.getElementById("modalTitle");
  const closeModal = document.getElementById("closeModal");
  const doneButton = document.getElementById("doneButton");
  const copyUpi = document.getElementById("copyUpi");
  const copyStatus = document.getElementById("copyStatus");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  const upiId = "rm2071712@okhdfcbank";

  // FOOTER YEAR
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // OPEN PURCHASE WINDOW
  function openPurchase(product) {
    if (!modal || !modalTitle) return;

    modalTitle.textContent = product;

    const contact = document.getElementById("contactSeller");

    if (contact) {
      contact.href =
        "mailto:YOUR_EMAIL@example.com?subject=" +
        encodeURIComponent("Website Order: " + product);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  // CLOSE PURCHASE WINDOW
  function closePurchase() {
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // BUY BUTTONS
  document.addEventListener("click", function (event) {
    const button = event.target.closest(".buy-btn");

    if (button) {
      event.preventDefault();
      openPurchase(
        button.dataset.product || "Website Design"
      );
    }
  });

  // CLOSE BUTTONS
  if (closeModal) {
    closeModal.addEventListener("click", closePurchase);
  }

  if (doneButton) {
    doneButton.addEventListener("click", closePurchase);
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closePurchase();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePurchase();
  });

  // COPY UPI ID
  if (copyUpi) {
    copyUpi.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(upiId);

        if (copyStatus) {
          copyStatus.textContent = "UPI ID copied successfully!";
        }
      } catch (error) {
        if (copyStatus) {
          copyStatus.textContent =
            "Please copy UPI ID manually: " + upiId;
        }
      }
    });
  }

  // MOBILE MENU
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const opened = nav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(opened)
      );
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // HOW TO PURCHASE SHORTCUT
  document.querySelectorAll('a[href="#how"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const section = document.getElementById("how");

      if (section) {
        event.preventDefault();
        section.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  console.log("RISHI_FX WEBSTUDIO: All functions initialized!");

});
