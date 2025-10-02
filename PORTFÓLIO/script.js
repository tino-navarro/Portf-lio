
export default SuaPagina;
import Threads from './threads.js';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Threads
    amplitude={1}
    distance={0}
    enableMouseInteraction={true}
  />
</div>

emailjs.init({
        publicKey: "B6Hu3EFbo0kSHIq_B",
      });

document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value
    }

    const serviceID = "service_pxnb4eb";
    const templateID = "template_250hc89";
    const submitButton = document.getElementById("submitBtn");
    submitButton.value = "Enviando...";
    submitButton.disabled = true;

    emailjs.send(serviceID, templateID, formData)
    .then(() => {
        Toastify({

            text: "E-mail enviado com sucesso!",
            duration: 3000,
            style: {
                background: "#28a745",
                color: "#f4f4f4",
            }

        }).showToast();
        
        document.getElementById("formulario").reset();
    })
    .catch((error) => {
        Toastify({

            text: "Erro ao enviar e-mail. Tente novamente!",
            duration: 3000,
            style: {
                background: "#dc3545",
                color: "#f4f4f4",
            }

        }).showToast();
    })
    .finally(() => {
        submitButton.value = "ENVIAR"
        submitButton.disabled = false;

    })
     


});