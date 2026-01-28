function togglePassword(id) {
  const input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

// Password match check
document.getElementById("registerForm")?.addEventListener("submit", e => {
  e.preventDefault();

  let p = pass.value;
  let cp = cpass.value;

  if (p !== cp) {
    alert("Passwords do not match");
    return;
  }

  alert("Registration successful (frontend)");
});

// Dummy AJAX username check
username?.addEventListener("blur", () => {
  const taken = ["admin", "test", "user"];
  userMsg.textContent = "";

  setTimeout(() => {
    if (taken.includes(username.value.toLowerCase())) {
      userMsg.textContent = "Username already taken";
      userMsg.style.color = "red";
    } else {
      userMsg.textContent = "Username available";
      userMsg.style.color = "lightgreen";
    }
  }, 600);
});
