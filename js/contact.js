// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().
const form = document.querySelector("#contactForm");

// Show an error next to the field.
function showError(field, message) {
  field.classList.add("is-invalid");
  document.querySelector(`#${field.id}Feedback`).textContent = message;
}

// Clear the field's previous error.
function clearError(field) {
  field.classList.remove("is-invalid");
  document.querySelector(`#${field.id}Feedback`).textContent = "";
}

// Check the rules defined in the HTML.
function checkField(field) {
  clearError(field);

  if (field.validity.valueMissing) {
    showError(field, field.type === "checkbox" ? "Please tick this box." : "This field is required.");
    return false;
  }
  if (field.validity.typeMismatch) {
    showError(field, "Enter a valid email address.");
    return false;
  }
  if (field.validity.tooShort) {
    showError(field, `Please write at least ${field.minLength} characters.`);
    return false;
  }

  return true;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const confirmBox = document.querySelector("#confirmBox");
  confirmBox.classList.add("d-none");
  let allGood = true;

  for (const field of form.querySelectorAll("[required]")) {
    if (!checkField(field)) allGood = false;
  }

  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const firstName = document.querySelector("#firstName");
  confirmBox.textContent = `Thanks, ${firstName.value}! Your form passed validation.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});