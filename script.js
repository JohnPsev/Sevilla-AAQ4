function validateForm() {

    // CLEAR
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("causeError").innerHTML = "";
    document.getElementById("actionError").innerHTML = "";
    document.getElementById("concernError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    // PERSONAL INFO
    let name = document.getElementById("fullname").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Enter name.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth == "") {
        document.getElementById("birthError").innerHTML = "Enter birthdate.";
        isValid = false;
    }

    let sex = document.getElementsByName("sex");
    let chosen = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            chosen = true;
        }
    }
    if (!chosen) {
        document.getElementById("sexError").innerHTML = "Select one.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (email == "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Invalid email.";
        isValid = false;
    }

    // ACCOUNT
    let user = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/;

    if (user.length < 8 || user.length > 20) {
        document.getElementById("userError").innerHTML = "8-20 chars.";
        isValid = false;
    }
    if (!pattern.test(user)) {
        document.getElementById("userError").innerHTML = "Letters & numbers only.";
        isValid = false;
    }

    let pass = document.getElementById("password").value;

    if (pass.length < 10) {
        document.getElementById("passError").innerHTML = "Too short.";
        isValid = false;
    }
    if (!/[A-Z]/.test(pass)) {
        document.getElementById("passError").innerHTML += "<br>Need uppercase.";
        isValid = false;
    }
    if (!/[a-z]/.test(pass)) {
        document.getElementById("passError").innerHTML += "<br>Need lowercase.";
        isValid = false;
    }
    if (!/[0-9]/.test(pass)) {
        document.getElementById("passError").innerHTML += "<br>Need number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirmPassword").value;
    if (pass !== confirm) {
        document.getElementById("confirmError").innerHTML = "Not match.";
        isValid = false;
    }

    // QUESTIONS
    let cause = document.getElementById("cause").value;
    if (cause == "") {
        document.getElementById("causeError").innerHTML = "Choose one.";
        isValid = false;
    }

    let action = document.getElementsByName("action");
    let checked = false;
    for (let i = 0; i < action.length; i++) {
        if (action[i].checked) {
            checked = true;
        }
    }
    if (!checked) {
        document.getElementById("actionError").innerHTML = "Pick one.";
        isValid = false;
    }

    let concern = document.getElementsByName("concern");
    let picked = false;
    for (let i = 0; i < concern.length; i++) {
        if (concern[i].checked) {
            picked = true;
        }
    }
    if (!picked) {
        document.getElementById("concernError").innerHTML = "Select one.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        document.getElementById("successMsg").innerHTML = "Signup successful!";
    }

    return isValid;
}