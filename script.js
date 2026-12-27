// 1. Seleccionar los elementos HTML

const formulario = document.getElementById("formulario");

const montoInput = document.getElementById("monto");
const interesInput = document.getElementById("interes");
const plazoInput = document.getElementById("plazo");

const mensaje = document.getElementById("mensaje");

const resultado = document.getElementById("resultado");


// 2. Escuchar cuando el usuario envía el formulario

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // 3. Obtener los valores

    const monto = Number(montoInput.value);
    const interes = Number(interesInput.value);
    const plazo = Number(plazoInput.value);

    // 4. Validar los datos

    mensaje.textContent = "";
    resultado.classList.add("oculto");

    if (
        montoInput.value === "" ||
        interesInput.value === "" ||
        plazoInput.value === ""
    ) {
        mensaje.textContent = "Completa todos los campos.";
        return;
    }

    if (monto <= 0 || interes < 0 || plazo <= 0) {
        mensaje.textContent = "Verifica los valores ingresados.";
        return;
    }

    // 5. Realizar los cálculos

    const ganancia = monto * interes * plazo / 100;

    const total = monto + ganancia;

    // 6. Mostrar los resultados

    document.getElementById("capital").textContent =
        formatoMoneda(monto);

    document.getElementById("ganancia").textContent =
        formatoMoneda(ganancia);

    document.getElementById("total").textContent =
        formatoMoneda(total);

    resultado.classList.remove("oculto");

});


// 7. Dar formato a los valores monetarios

function formatoMoneda(valor) {

    return new Intl.NumberFormat("es-DO", {
        style: "currency",
        currency: "DOP"
    }).format(valor);

}