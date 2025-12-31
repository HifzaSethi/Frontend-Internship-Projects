const form = document.getElementById("dynamicForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  // Inputs
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");

  // Errors
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");
  const termsError = document.getElementById("termsError");

  // Reset errors
  document
    .querySelectorAll(".error-text")
    .forEach((err) => (err.style.display = "none"));

  // Name validation
  if (name.value.trim() === "" || name.value.length < 4) {
    nameError.style.display = "block";
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value)) {
    emailError.style.display = "block";
    isValid = false;
  }

  // Password validation
  const specialCharPattern = /[!@#$%^&*]/;

  if (password.value.length < 6 || !specialCharPattern.test(password.value)) {
    passwordError.style.display = "block";
    isValid = false;
  }

  // Confirm password
  if (password.value !== confirmPassword.value) {
    confirmError.style.display = "block";
    isValid = false;
  }

  // Terms
  if (!terms.checked) {
    termsError.style.display = "block";
    isValid = false;
  }

  // Final result
  if (isValid) {
    document.querySelector(".success-msg").style.display = "block";
    form.reset();
  }
});
