document.getElementById("contactForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    let valid = true;

    let name_input = document.getElementById("name");
    let email_input = document.getElementById("email");
    let message_input = document.getElementById("message");

    let name_error = document.getElementById("name-error");
    let email_error = document.getElementById("email-error");
    let message_error = document.getElementById("message-error");

    name_error.innerText = "";
    email_error.innerText = "";
    message_error.innerText = "";

    if (name_input.value.trim() == "") {
        name_error.innerText = "Please enter your name.";
        valid = false;
    }

    let email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email_pattern.test(email_input.value.trim())) {
        email_error.innerText = "Please enter a valid email address.";
        valid = false;
    }

    if (message_input.value.trim() == "") {
        message_error.innerText = "Please enter a message.";
        valid = false;
    }

    if (valid) {
        const form = document.getElementById("contactForm");
        const submitBtn = document.getElementById("submit");
        const originalText = submitBtn.value;
        const formData = new FormData(form);

        submitBtn.disabled = true;
        submitBtn.value = "Sending...";

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const result = await response.json();

            if (result.success) {
                alert("Form submitted successfully!");
                form.reset();
            } else {
                alert("Form submission failed. Please try again.");
            }
        } catch (error) {
            alert("An error occurred while submitting the form. Please try again.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.value = originalText;
        }
    }
});