const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const formAlert = document.querySelector("#form-alert");
  const successMessage = document.querySelector("#success-message");
  const requiredFieldIds = ["name", "email", "subject", "message"];

  function validateField(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    const value = field.value.trim();
    let errorMessage = "";

    if (!value) {
      errorMessage = "Please fill in this field.";
    } else if (
      field.type === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      errorMessage = "Enter a valid email address, like name@example.com.";
    }

    field.setAttribute("aria-invalid", String(Boolean(errorMessage)));
    errorElement.textContent = errorMessage;
    return errorMessage === "";
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formAlert.textContent = "";
    successMessage.textContent = "";

    const fields = requiredFieldIds.map((id) => document.getElementById(id));
    const isValid = fields.map(validateField).every(Boolean);

    if (!isValid) {
      formAlert.textContent = "Please check the fields marked below.";
      fields.find((field) => field.getAttribute("aria-invalid") === "true")?.focus();
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").selectedOptions[0].text;
    const message = document.getElementById("message").value.trim();

    const emailBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message
    ].join("\n");

    const mailto = `mailto:Biancagruber766@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    successMessage.textContent = "Your email app should open with your message ready to review and send.";
    window.location.href = mailto;
  });

  requiredFieldIds.forEach((id) => {
    const field = document.getElementById(id);

    function clearErrorAsCorrected() {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
      formAlert.textContent = "";
      successMessage.textContent = "";
    }

    field.addEventListener("input", clearErrorAsCorrected);
    field.addEventListener("change", clearErrorAsCorrected);
  });
}

const adviceButton = document.querySelector("#advice-button");
const adviceText = document.querySelector("#advice-text");

if (adviceButton && adviceText) {
  adviceButton.addEventListener("click", async () => {
    adviceButton.disabled = true;
    adviceText.textContent = "Loading a thought…";

    try {
      const response = await fetch("https://api.adviceslip.com/advice", {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!data.slip?.advice) {
        throw new Error("The API did not return advice.");
      }

      adviceText.textContent = data.slip.advice;
    } catch {
      adviceText.textContent = "Couldn’t load a thought right now. Please try again.";
    } finally {
      adviceButton.disabled = false;
    }
  });
}
