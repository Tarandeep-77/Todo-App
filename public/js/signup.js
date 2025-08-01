document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("signup-form").addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        let nameError = document.getElementById("nameError");
        let emailError = document.getElementById("emailError");
        let passwordError = document.getElementById("passwordError");

        let valid = true;

        if (!/^[A-Za-z]+$/.test(name)) {
            nameError.innerText = "Name must contain only alphabets (A-Z or a-z).";
            nameError.style.color = "red";
            valid = false;
        } else {
            nameError.innerText = "";
        }

        if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            emailError.innerText = "Enter a valid email (e.g., user@example.com).";
            emailError.style.color = "red";
            valid = false;
        } else {
            emailError.innerText = "";
        }

        if (!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&_\-])[A-Za-z\d@$!%*?&_\-]{8,}/.test(password)) {
            passwordError.innerText = "Password must be at least 8 characters, include uppercase, lowercase, number, and special character.";
            passwordError.style.color = "red";
            valid = false;
        } else {
            passwordError.innerText = "";
        }

        if (valid) {
            fetch("/signup", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password })
                })
                .then(response => response.json())
                .then(data => {
                    console.log("Server Response:", data);
                    if (data.message === "Signup Successful!") {
                        alert("Sign up successful!");
                        window.location.href = "/signin";

                    } else {
                        alert("Error: " + data.message);
                    }
                })
                .catch(error => console.error("Fetch Error:", error));
        }
    });
});