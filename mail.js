
  function sendEmail() {
  const name = document.querySelector(".name-input").value.trim();
  const email = document.querySelector(".mail-input").value.trim();
  const message = document.querySelector(".message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill out all fields.");
    return;
  }

  const templateParams = {
    name,
    email,
    message,
  }
   emailjs
    .send("service_dx6wtpp", "template_pfadabb", templateParams)
    .then(() => {
      alert("✅ Email sent successfully!");
      document.querySelector(".suggestion-form").reset(); // formu temizle
    })
    .catch((error) => {
      console.error("Email sending error:", error);
      alert("❌ Email could not be sent.");
    });
}

