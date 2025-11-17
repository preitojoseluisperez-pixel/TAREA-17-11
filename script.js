const apiKey = `ad318b541e9c4e16f9b6eaa8`;
const apiURL = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;

document.getElementById("convertir").addEventListener("click", async () => {
    const monto = parseFloat(document.getElementById("monto").value);

    if (isNaN(monto) || monto <= 0) {
        alert("Ingrese un monto válido.");
        return;
    }

    try {
        const respuesta = await fetch(apiURL);
        const datos = await respuesta.json();

        const rates = datos.conversion_rates;

        const guaranies = monto * rates.PYG;
        const pesos = monto * rates.ARS;
        const reales = monto * rates.BRL;

        document.getElementById("resultados").innerHTML = `
            <p><strong>Guaraníes (PYG):</strong> ${guaranies.toLocaleString()}</p>
            <p><strong>Peso Argentino (ARS):</strong> ${pesos.toLocaleString()}</p>
            <p><strong>Real Brasileño (BRL):</strong> ${reales.toFixed(2)}</p>
        `;
    } catch (error) {
        alert("Error al obtener los datos. Verifique la API Key o conexión.");
    }
});
