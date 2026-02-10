function validateForm() {

    // Fetch input values using DOM
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var mobile = document.getElementById("mobile").value;

    // Name validation
    if (name === "") {
        alert("Name is required");
        return false;
    }

    // Email validation
    if (email === "") {
        alert("Email is required");
        return false;
    }

    // Password validation
var passwordPattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;

if (!passwordPattern.test(password)) {
    alert("Password must be at least 8 characters, contain one uppercase letter and one special character");
    return false;
}


    // Mobile validation
    if (mobile.length !== 10) {
        alert("Mobile number must be 10 digits");
        return false;
    }

    // If all validations pass
    alert("Form submitted successfully!");
    return true;
}
