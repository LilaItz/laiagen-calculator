//----------------------------CALCULADORA DE INTEGRACIONES----------------------
const btn = document.getElementById("btn-calcular");
const inicio = document.getElementById("pantalla-inicio");
const calculo = document.getElementById("pantalla-calculo");

btn.addEventListener("click", () => {
    inicio.style.display = "none";
    calculo.style.display = "block";
});

const planes = {
    start: [
        "Integración a CRM",
        "Asistente IA Whatsapp",
        "Calendario de agendas"
    ],
    sales: [
        "Integración a CRM",
        "LLamadas IA",
        "Asistente IA Whatsapp",
        "Asistente IA Redes Sociales",
        "Web Call IA",
        "Email",
        "Landing Page (template) + Hosting"
    ],
    growth: [
        "Integración a CRM",
        "LLamadas IA",
        "Asistente IA Whatsapp",
        "Asistente IA Redes Sociales",
        "Web Call IA",
        "Email",
        "Landing Page (template) + Hosting",
        "Calendarios múltiples"
    ],
    enterprise: [
        "Integración a CRM",
        "Asistente IA Llamadas",
        "Asistente IA Whatsapp",
        "Asistente IA Redes Sociales",
        "Web Call IA",
        "Web Chat IA",
        "Email marketing",
        "Landing Page (template) + Hosting",
        "Calendarios múltiples",
        "White label"
    ]
};

const botonesPlan = document.querySelectorAll(".plan");

botonesPlan.forEach(boton => {
    boton.addEventListener("click", () => {
        const plan = boton.dataset.plan;

        // quitar estado a todos
        botonesPlan.forEach(b => b.classList.remove("active"));

        // activar solo el seleccionado
        boton.classList.add("active");

        renderizarIntegraciones(plan);
    });
});

function formatear(numero) {
    return "$ " + Number(numero.toFixed(3));
}
function limpiarNumero(texto) {
    return parseFloat(texto.replace("$", "").trim()) || 0;
}

function renderizarIntegraciones(plan) {
    const tabla = document.getElementById("tabla-integraciones");

    tabla.innerHTML = ""; //limpia todo

    const items = planes[plan];

    //Crear filas normales
    items.forEach(item => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td class="int-item">${item}</td>
            <td><input type="number" class="int-valor"></td>
            <td><input type="number" class="int-cantidad"></td>
            <td class="int-subtotal">0</td>
            <td><button class="btn-eliminar">✖</button></td>
        `;

        tabla.appendChild(fila);
    });

    //SOLO si es enterprise → agregar botón +
    if (plan === "enterprise") {
        const filaExtra = document.createElement("tr");

        filaExtra.innerHTML = `
            <td class="int-item celda-boton">
                <button id="btn-agregar-item">+ Agregar</button>
            </td>
        `;

        tabla.appendChild(filaExtra);

        //ACTIVAR el botón
        const btnAgregar = document.getElementById("btn-agregar-item");

        btnAgregar.addEventListener("click", () => {
            agregarNuevoItem();
        });
    }
}

function agregarNuevoItem() {
    const tabla = document.getElementById("tabla-integraciones");

    const nuevaFila = document.createElement("tr");

    nuevaFila.innerHTML = `
        <td><input type="text" class="nuevo-item-nombre" placeholder="Nuevo item"></td>
        <td><input type="number" class="int-valor"></td>
        <td><input type="number" class="int-cantidad"></td>
        <td class="int-subtotal">0</td>
        <td><button class="btn-eliminar">✖</button></td>
    `;

    //insertar antes del botón +
    const botonFila = document.getElementById("btn-agregar-item").closest("tr");

    tabla.insertBefore(nuevaFila, botonFila);
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-eliminar")) {
        const fila = e.target.closest("tr");
        fila.remove();
    }
});

const btnCalcularInt = document.getElementById("btn-calcular-integraciones");

btnCalcularInt.addEventListener("click", () => {

    const filas = document.querySelectorAll("#tabla-integraciones tr");

    let totalGeneral = 0;

    filas.forEach(fila => {
        const valorInput = fila.querySelector(".int-valor");
        const cantidadInput = fila.querySelector(".int-cantidad");
        const subtotalCelda = fila.querySelector(".int-subtotal");

        if (valorInput && cantidadInput && subtotalCelda) {

            const valor = parseFloat(valorInput.value) || 0;
            const cantidad = parseFloat(cantidadInput.value) || 0;

            const subtotal = valor * cantidad;

            subtotalCelda.textContent = formatear(subtotal);

            totalGeneral += subtotal;
        }
    });

    // Mostrar total
    document.querySelector(".int-total").textContent = formatear(totalGeneral);
    

    // Aplicar descuento
    const dscInput = document.querySelector(".input-dsc");
    const dsc = parseFloat(dscInput.value) || 0;

    const totalFinal = totalGeneral * (1 - dsc / 100);

    document.querySelector(".int-total-final").textContent = formatear(totalFinal);
    document.querySelectorAll(".cost-int").forEach(el => {
    el.textContent = formatear(totalFinal);
    });
});

const btnMes1 = document.getElementById("btn-calcular-mes1");

btnMes1.addEventListener("click", () => {

    const filas = document.querySelectorAll("#tabla-costos tr");

    let totalMes1 = 0;

    filas.forEach(fila => {

        const precio = parseFloat(fila.dataset.precio);
        const cantidad = parseFloat(fila.querySelector(".cantidad").value) || 0;

        const costoMes1 = cantidad * precio;

        fila.querySelector(".mes1").textContent = formatear(costoMes1);

        totalMes1 += costoMes1;
    });

    //  usar limpiarNumero porque tiene $
    const integraciones = limpiarNumero(document.querySelector(".cost-int").textContent);

    document.querySelectorAll(".total-cost")[0].textContent = formatear(totalMes1 + integraciones);
});

const btnMesN = document.getElementById("btn-calcular-costos");

btnMesN.addEventListener("click", () => {

    const filas = document.querySelectorAll("#tabla-costos tr");

    let totalMes1 = 0;
    let totalMesN = 0;

    filas.forEach(fila => {

        const precio = parseFloat(fila.dataset.precio);

        const cantidad = parseFloat(fila.querySelector(".cantidad").value) || 0;
        const usado = parseFloat(fila.querySelector(".usado").value) || 0;
        const agregado = parseFloat(fila.querySelector(".agregado").value) || 0;

        if (usado > cantidad) {
            alert("No puedes usar más de lo que compraste");
            return;
        }

        // MES 1
        const costoMes1 = cantidad * precio;
        fila.querySelector(".mes1").textContent = formatear(costoMes1);

        // SALDO
        const saldo = cantidad - usado;
        fila.querySelector(".saldo").textContent = formatear(saldo);

        // MES N (solo lo nuevo que compra)
        const costoMesN = agregado * precio;
        fila.querySelector(".mes-n-result").textContent = formatear(costoMesN);

        totalMes1 += costoMes1;
        totalMesN += costoMesN;
    });

    const integraciones = limpiarNumero(document.querySelector(".cost-int").textContent);

    const fee = parseFloat(document.getElementById("fee-mensual").value) || 0;

    document.querySelectorAll(".total-cost")[0].textContent = formatear(totalMes1 + integraciones);
    document.querySelectorAll(".total-cost")[1].textContent = formatear(totalMesN + integraciones + fee);

});

