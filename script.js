let cart = 0;

function addToCart() {
    cart++;
    document.getElementById("cartCount").innerText = cart;
}

const greeting = document.getElementById("greeting");
if (greeting) {
    const hour = new Date().getHours();
    let message = "Good Evening";

    if (hour < 12) {
        message = "Good Morning";
    } else if (hour < 18) {
        message = "Good Afternoon";
    }

    greeting.innerText = message + " | " + new Date().toDateString();
}

function validateForm() {
    const email = document.getElementById("email").value;

    if (!email.includes("@")) {
        alert("Please enter a valid email address!");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
