document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    let name = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let gender = document.getElementById("gender").value;

    if (name === "") {
        document.getElementById("nameError").innerText = "Name required";
        valid = false;
    }

    if (!email.includes("@")) {
        document.getElementById("emailError").innerText = "Invalid email";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Minimum 6 characters";
        valid = false;
    }

    if (gender === "") {
        document.getElementById("genderError").innerText = "Select gender";
        valid = false;
    }

    if (valid) {
        alert("Registration Successful!");
    }
});
