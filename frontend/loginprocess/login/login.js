let email = document.getElementById("email");
let password = document.getElementById("password");
let btn = document.getElementById("btn");
let msg = document.getElementById("msg");

async function login() {
  if (email.value === "" || password.value === "") {
    msg.textContent = "Please fill all fields";
    msg.style.color = "red";
    return;
  }

  try {
    let res = await fetch(
      "http://localhost:3000/user?email=" +
        encodeURIComponent(email.value)
    );

    let users = await res.json();

    if (users.length === 0) {
      msg.textContent = "User not exist!";
      msg.style.color = "red";
      return;
    }

    if (users[0].password === password.value) {
      msg.textContent = "Login successful 🎉";
      msg.style.color = "green";

      localStorage.setItem("local_user", users[0].email);

      setTimeout(() => {
        // ✅ CORRECT PATH
        window.location.href = "../../html/index.html";
      }, 800);
    } else {
      msg.textContent = "Invalid credentials";
      msg.style.color = "red";
    }
  } catch (error) {
    msg.textContent = "Server not running!";
    msg.style.color = "red";
    console.error(error);
  }
}

btn.addEventListener("click", function (e) {
  e.preventDefault();
  msg.textContent = "";
  login();
});
