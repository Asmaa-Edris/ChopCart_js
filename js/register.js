let firstNameInput = document.getElementById("firstName");
let lastNameInput = document.getElementById("lastName");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let registerBtn = document.getElementById("sign_up");

registerBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (
    firstNameInput.value === "" ||
    lastNameInput.value === "" ||
    emailInput.value === "" ||
    passwordInput.value === ""
  ) {
    alert("Please fill in all fields");
  } else {
    localStorage.setItem("firstNameInput", firstNameInput.value.trim());
    localStorage.setItem("lastNameInput", lastNameInput.value.trim());
    localStorage.setItem("emailInput", emailInput.value.trim().toLowerCase());
    localStorage.setItem("passwordInput", passwordInput.value.trim());

    setTimeout(() => {
      window.location = "login.html";
    }, 500);
  }
});
