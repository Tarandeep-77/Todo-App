document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("signin-form").addEventListener("submit", function(e) {
        e.preventDefault();

        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;

        fetch("/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            })
            .then(response => response.json())
            .then(data => {
                if (data.message === "Signin Successful!") {
                    localStorage.setItem("currentUserEmail", data.email);
                    localStorage.setItem("currentUserName", data.name);

                    alert("Sign in successful!");
                    window.location.href = "/todo";
                } else {
                    alert("Error: " + data.message);
                }
            })
            .catch(error => {
                console.error("Error during sign-in:", error);
                alert("Something went wrong!");
            });
    });
});