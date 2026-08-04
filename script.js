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
        "Asistente IA Redes Sociales",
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
        "Asistente LLamadas IA",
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

botonesPlan[0].classList.add("active");
renderizarIntegraciones("start");

function formatear(numero) {
    return "$ " + Number(numero.toFixed(3));
}
function formatearCantidad(numero) {
    return String(Number(numero.toFixed(3)));
}
function limpiarNumero(texto) {
    return parseFloat(texto.replace("$", "").trim()) || 0;
}

const CONFIG_COMERCIAL = {
    margenObjetivo: 40,
    margenMinimo: 25
};

function calcularPrecioConMargen(costo, margenPorcentaje) {
    if (costo <= 0) return 0;

    return costo / (1 - margenPorcentaje / 100);
}

function calcularMargenActual(precioFinal, costo) {
    if (precioFinal <= 0) return 0;

    return ((precioFinal - costo) / precioFinal) * 100;
}

function actualizarPrecioFinal(costoBase) {
    const precioMensualFinal = calcularPrecioConMargen(
        costoBase,
        CONFIG_COMERCIAL.margenObjetivo
    );

    const precioAnualFinal = precioMensualFinal * 12;

    const margenActual = calcularMargenActual(precioMensualFinal, costoBase);

    document.getElementById("precio-mensual-final").textContent =
        formatear(precioMensualFinal);

    document.getElementById("precio-anual-final").textContent =
        formatear(precioAnualFinal);

    actualizarEstadoMargen(margenActual);
}

function actualizarEstadoMargen(margenActual) {
    const estadoMargen = document.getElementById("estado-margen");
    const cardMargen = document.getElementById("card-margen");

    cardMargen.classList.remove("margen-ok", "margen-alerta", "margen-riesgo");

    if (margenActual >= CONFIG_COMERCIAL.margenObjetivo) {
        estadoMargen.textContent = `Saludable (${formatearCantidad(margenActual)}%)`;
        cardMargen.classList.add("margen-ok");
    } else if (margenActual >= CONFIG_COMERCIAL.margenMinimo) {
        estadoMargen.textContent = `Aceptable (${formatearCantidad(margenActual)}%)`;
        cardMargen.classList.add("margen-alerta");
    } else {
        estadoMargen.textContent = `Riesgo (${formatearCantidad(margenActual)}%)`;
        cardMargen.classList.add("margen-riesgo");
    }
}

function validarNumerosNoNegativos(contenedor) {
    const inputs = contenedor.querySelectorAll('input[type="number"]');

    for (const input of inputs) {
        if (input.value === "") {
            input.classList.remove("input-error");
            continue;
        }

        const valor = Number(input.value);

        if (Number.isNaN(valor) || valor < 0) {
            input.classList.add("input-error");
            input.focus();
            alert("No se aceptan números negativos.");
            return false;
        }

        if (input.classList.contains("input-dsc") && valor > 100) {
            input.classList.add("input-error");
            input.focus();
            alert("El descuento no puede ser mayor a 100%.");
            return false;
        }

        input.classList.remove("input-error");
    }

    return true;
}

function sincronizarResumenes() {
    const resumenIntegraciones = document.getElementById("resumen-integraciones");

    if (resumenIntegraciones) {
        resumenIntegraciones.textContent = document.querySelector(".int-total-final").textContent;
    }
}

function activarResultado(cardActivo, cardInactivo) {
    const activo = document.getElementById(cardActivo);
    const inactivo = document.getElementById(cardInactivo);

    if (activo) {
        activo.classList.add("resultado-activo");
    }

    if (inactivo) {
        inactivo.classList.remove("resultado-activo");
    }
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
    if (["enterprise", "growth", "start", "sales"].includes(plan)) {
        const filaExtra = document.createElement("tr");

        filaExtra.innerHTML = `
            <td colspan="5" class="int-item celda-boton">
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
    if (!validarNumerosNoNegativos(document.querySelector(".integration-calculator-container"))) {
        return;
    }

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

    sincronizarResumenes();
});

const btnMes1 = document.getElementById("btn-calcular-mes1");

btnMes1.addEventListener("click", () => {
    if (!validarNumerosNoNegativos(document.querySelector(".costs-calculator-container"))) {
        return;
    }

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

    const totalBaseMes1 = totalMes1 + integraciones;

    document.querySelectorAll(".total-cost")[0].textContent = formatear(totalBaseMes1);
    
    actualizarPrecioFinal(totalBaseMes1);
    
    activarResultado("card-total-mes1", "card-total-mes-agregado");
    sincronizarResumenes();
});

const btnMesN = document.getElementById("btn-calcular-costos");

btnMesN.addEventListener("click", () => {
    if (!validarNumerosNoNegativos(document.querySelector(".costs-calculator-container"))) {
        return;
    }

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
        fila.querySelector(".saldo").textContent = formatearCantidad(saldo);

        // MES N (solo lo nuevo que compra)
        // MES AGREGADO
        // Se calcula usando el saldo que sobró + la cantidad agregada
        const cantidadDisponibleMesAgregado = saldo + agregado;
        const costoMesN = cantidadDisponibleMesAgregado * precio;

        fila.querySelector(".mes-n-result").textContent = formatear(costoMesN);

        totalMes1 += costoMes1;
        totalMesN += costoMesN;
    });

    const integraciones = limpiarNumero(document.querySelector(".cost-int").textContent);

    const fee = parseFloat(document.getElementById("fee-mensual").value) || 0;

    const totalBaseMes1 = totalMes1 + integraciones;
    const totalBaseMesAgregado = totalMesN + integraciones + fee;
    
    document.querySelectorAll(".total-cost")[0].textContent = formatear(totalBaseMes1);
    document.querySelectorAll(".total-cost")[1].textContent = formatear(totalBaseMesAgregado);
    
    actualizarPrecioFinal(totalBaseMesAgregado);
    
    activarResultado("card-total-mes-agregado", "card-total-mes1");
    sincronizarResumenes();

});

const btnVistaInterna = document.getElementById("btn-vista-interna");
const cardMargen = document.getElementById("card-margen");

btnVistaInterna.addEventListener("click", () => {
    cardMargen.classList.toggle("visible");

    if (cardMargen.classList.contains("visible")) {
        btnVistaInterna.textContent = "Ocultar vista interna";
    } else {
        btnVistaInterna.textContent = "Vista interna";
    }
});

sincronizarResumenes();

