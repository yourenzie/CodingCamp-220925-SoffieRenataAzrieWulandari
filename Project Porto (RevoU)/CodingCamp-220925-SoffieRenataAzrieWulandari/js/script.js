welcomeMessage();

function welcomeMessage() {
    let username = prompt("Enter your name:");
    if (username) {

        document.getElementById("username").innerHTML = username;
    } else {

        alert("Welcome to my portfolio!");
    }
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
    } else {
        alert(`Thanks, ${name}! Form submitted successfully!`);
    }
}