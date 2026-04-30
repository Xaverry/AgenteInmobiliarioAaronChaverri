document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("formMessage");

  if (!contactForm || !formMessage) {
    return;
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const interes = document.getElementById("interes").value;
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !telefono || !interes || !mensaje) {
      mostrarMensaje("Por favor completa todos los campos.", "error");
      return;
    }

    if (!validarEmail(email)) {
      mostrarMensaje("Por favor ingresa un correo electrónico válido.", "error");
      return;
    }

    mostrarMensaje("Mensaje enviado correctamente. Pronto te contactaré.", "success");
    contactForm.reset();
  });

  function mostrarMensaje(texto, tipo) {
    formMessage.textContent = texto;
    formMessage.classList.remove("msg-success", "msg-error");

    if (tipo === "success") {
      formMessage.classList.add("msg-success");
    } else {
      formMessage.classList.add("msg-error");
    }
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});

/*Seccion para imagenes internas de las cards*/
document.addEventListener("DOMContentLoaded", () => {
  const sliders = document.querySelectorAll(".image-slider");

  sliders.forEach(slider => {
    const img = slider.querySelector("img");
    const images = JSON.parse(slider.getAttribute("data-images"));

    let index = 0;

    setInterval(() => {
      index = (index + 1) % images.length;
      img.src = images[index];
    }, 3000); // cambia cada 3 segundos
  });
});