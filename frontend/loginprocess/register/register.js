let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let btn = document.getElementById("btn");
let msg = document.getElementById("msg");

async function register() {
  try {
    let check = await fetch(
      "http://localhost:3000/user?email=" +
        encodeURIComponent(email.value)
    );

    let users = await check.json();

    if (users.length > 0) {
      msg.textContent = "User already exists";
      msg.style.color = "red";
      return;
    }

    await fetch("http://localhost:3000/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username.value,
        email: email.value,
        password: password.value
      })
    });

    msg.textContent = "Registration successful 🎉";
    msg.style.color = "green";

    setTimeout(() => {
      window.location.href = "../login/login.html";
    }, 1000);

  } catch (error) {
    msg.textContent = "Server error!";
    msg.style.color = "red";
    console.error(error);
  }
}

btn.addEventListener("click", function (e) {
  e.preventDefault();

  if (
    username.value === "" ||
    email.value === "" ||
    password.value === ""
  ) {
    alert("Please fill all fields");
    return;
  }

  register();
});
