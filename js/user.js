let infouser = document.querySelector(".user_info");
let userdata = document.querySelector("#user");
 let link = document.querySelector("#link");

// Check if user is logged in (by email in localStorage)
if (localStorage.getItem("emailInput")) {
    link.remove(); 
    infouser.style.display = "flex"; 
    userdata.innerHTML = " Hello, " + localStorage.getItem("firstNameInput"); // Display user name
}

let logOutBtn=document.querySelector("#logout")

logOutBtn.addEventListener("click",function(){
  localStorage.clear()
  setTimeout(()=>{
    window.location="login.html"
  },1500)
})
