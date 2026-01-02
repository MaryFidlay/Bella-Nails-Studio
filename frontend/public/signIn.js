const signInForm = document.getElementById("signInForm");

signInForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if(user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        alert(`Welcome, ${user.name}!`);
        window.location.href = "schedule.html";
    } else {
        alert("Invalid email or password!");
    }
});
