// Function to handle the button click action
document.getElementById("cta-btn").addEventListener("click", function () {
  // Show a greeting pop-up message
  alert(
    "Thank you for visiting my portfolio! Let’s build something great together.",
  );

  // Smoothly scroll straight down to the Contact Section
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});
