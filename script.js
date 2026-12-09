
function validateForm() {

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let formMessage = document.getElementById("formMessage");

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonePattern = /^[0-9()+\s-]+$/;

    formMessage.style.color = "#8B1E2D";

    if (name === "") {
        formMessage.innerHTML = "Please enter your full name.";
        return false;
    }

    if (!emailPattern.test(email)) {
        formMessage.innerHTML = "Please enter a valid email address.";
        return false;
    }

    if (!phonePattern.test(phone) || phone.replace(/\D/g, "").length < 10) {
        formMessage.innerHTML = "Please enter a valid phone number.";
        return false;
    }

    if (message === "") {
        formMessage.innerHTML = "Please enter a message.";
        return false;
    }

    formMessage.style.color = "green";
    formMessage.innerHTML = "Thank you! Your form has been completed successfully.";

    document.getElementById("contactForm").reset();

    return false;
}
