// Function to handle form submission and redirect   
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission behavior

    // Here you can add AJAX to send form data to a server, if needed.
    // For now, we simulate a successful submission and redirect.

    alert("Your message has been sent successfully!"); // You can customize this message

    // Redirect to the home page after successful submission
    window.location.href = "index.html"; // Redirect to the home page
});