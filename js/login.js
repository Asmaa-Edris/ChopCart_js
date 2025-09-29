let email = document.getElementById("email");
let password = document.getElementById("password");
let loginBtn = document.getElementById("sign_in");

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  let getEmail = localStorage.getItem("emailInput");
  let getPassword = localStorage.getItem("passwordInput");

  if (email.value === "" || password.value === "") {
    alert("Please fill in all fields");
  } else if (
    getEmail &&
    getPassword &&
    getEmail.trim() === email.value.trim().toLowerCase() &&
    getPassword.trim() === password.value.trim()
  ) {
    setTimeout(() => {
      window.location = "index.html";
    }, 500);
  } else {
    alert("Email or password is wrong");
  }
});
