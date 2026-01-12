// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn?.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Eligibility Checker
const eligibilityForm = document.getElementById("eligibilityForm");
const eligibilityResult = document.getElementById("eligibilityResult");

eligibilityForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const medicaid = document.getElementById("medicaid").value;
  const athome = document.getElementById("athome").value;
  const caregiver = document.getElementById("caregiver").value;

  let message = "";

  if (medicaid === "yes" && athome === "yes") {
    message = "✅ You may qualify for CDS! Next step: start an application or call us for help.";
  } else if (medicaid === "no") {
    message = "ℹ️ CDS is typically Medicaid-funded. Call us — we can explain options and next steps.";
  } else if (medicaid === "unsure") {
    message = "✅ Not sure about Medicaid? No problem — call us and we’ll help you verify eligibility.";
  } else {
    message = "ℹ️ You may still qualify depending on your situation. Please call us for guidance.";
  }

  if (caregiver === "no") {
    message += " (You can still apply even if you don’t have a caregiver in mind.)";
  }

  eligibilityResult.textContent = message;
  eligibilityResult.classList.add("show");
});

// Application Forms (demo confirmation)
const appResult = document.getElementById("appResult");
const clientAppForm = document.getElementById("clientAppForm");
const caregiverAppForm = document.getElementById("caregiverAppForm");

function showAppMessage(text) {
  appResult.textContent = text;
  appResult.classList.add("show");
  appResult.scrollIntoView({ behavior: "smooth", block: "center" });
}

clientAppForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  clientAppForm.reset();
  showAppMessage("✅ Client application submitted! We’ll contact you soon.");
});

caregiverAppForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  caregiverAppForm.reset();
  showAppMessage("✅ Caregiver application submitted! We’ll contact you with next steps.");
});

// FAQ accordion
document.querySelectorAll(".faq-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const isActive = btn.classList.contains("active");

    // close all
    document.querySelectorAll(".faq-item").forEach((b) => {
      b.classList.remove("active");
      const icon = b.querySelector(".faq-icon");
      if (icon) icon.textContent = "+";
    });

    if (!isActive) {
      btn.classList.add("active");
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = "–";
    }
  });
});

// Modal: Privacy + HIPAA
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

function openModal(title, bodyHtml) {
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modal.classList.add("show");
}

function closeModal() {
  modal.classList.remove("show");
}

document.getElementById("privacyBtn")?.addEventListener("click", () => {
  openModal(
    "Privacy Notice",
    `
      <p>We respect your privacy. Information submitted through this website is used only to respond to your request and provide services.</p>
      <p>If you would prefer not to submit information online, please call us at <strong>314-814-4835</strong>.</p>
      <p><em>Note:</em> This website demo form currently shows a confirmation message and does not send emails unless you add email functionality.</p>
    `
  );
});

document.getElementById("hipaaBtn")?.addEventListener("click", () => {
  openModal(
    "HIPAA Statement",
    `
      <p>Multicare Home Health LLC is committed to protecting personal information and treating clients with respect and confidentiality.</p>
      <p>For sensitive medical details, we recommend calling us directly rather than typing private health information into a website form.</p>
    `
  );
});

modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
