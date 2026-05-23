document.getElementById("formCita").addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;

  const mensaje = `📅 Nueva cita:\n👤 Nombre: ${nombre}\n📧 Email: ${email}\n📆 Fecha: ${fecha}\n⏰ Hora: ${hora}`;

  // Tus datos reales
  const token = "8000083714:AAH5phdLFdYCxIB41vmI-RiCDv_-KBIXfLU";
  const chat_id = "1496714220";
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chat_id,
      text: mensaje
    })
  })
  .then(response => response.json())
  .then(data => {
    if (data.ok) {
      document.getElementById("confirmacion").innerText =
        "✅ Your appointment has been sent successfully!";
    } else {
      document.getElementById("confirmacion").innerText =
        "❌ Error: " + data.description;
    }
  })
  .catch(error => {
    document.getElementById("confirmacion").innerText =
      "❌ Error sending appointment. Please try again.";
  });
});
