function validateForm() {
  let isValid = true;

  // Get input values
  const name = document.getElementById("name").value.trim();
  const address = document.getElementById("address").value.trim();
  const city = document.getElementById("city").value.trim();
  const state = document.getElementById("state").value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const mobile = document.getElementById("mobile").value.trim();
  const email = document.getElementById("email").value.trim();

  // Patterns
  const namePattern = /^[A-Za-z ]+$/;
  const mobilePattern = /^[0-9]{10}$/;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

  // Clear old errors
  document.querySelectorAll(".error").forEach(e => e.innerHTML = "");

  // Validation checks
  if (!name || !namePattern.test(name)) {
    document.getElementById("nameError").innerHTML = "Enter valid name.";
    isValid = false;
  }
  if (!address) {
    document.getElementById("addressError").innerHTML = "Address required.";
    isValid = false;
  }
  if (!city || !namePattern.test(city)) {
    document.getElementById("cityError").innerHTML = "Enter valid city.";
    isValid = false;
  }
  if (!state || !namePattern.test(state)) {
    document.getElementById("stateError").innerHTML = "Enter valid state.";
    isValid = false;
  }
  if (!gender) {
    document.getElementById("genderError").innerHTML = "Select gender.";
    isValid = false;
  }
  if (!mobilePattern.test(mobile)) {
    document.getElementById("mobileError").innerHTML = "Enter 10-digit number.";
    isValid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerHTML = "Enter valid email.";
    isValid = false;
  }

  // If valid → go to welcome page
  if (isValid) {
    localStorage.setItem("studentName", name);
    window.location.href = "welcome.html";
  }

  return false;
}
