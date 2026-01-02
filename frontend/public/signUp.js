const signupForm = document.getElementById("signUpForm");

signupForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users") || "[]");

    if(users.some(u => u.email === email)) {
        alert("Email already registered!");
        return;
    }

    users.push({ name, email, phone, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Registration successful! Returning to main page.");
    window.location.href = "index.html";
});
