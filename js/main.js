document.getElementById("derivar").addEventListener("click", () => {
    const funcion = document.getElementById("funcion").value;
    let derivada = "Función inválida";

    try {
        derivada = funcion.replace(/(\d*)x\^(\d+)/g, (match, a, b) => {
            let coef = a === "" ? 1 : parseInt(a);
            let exp = parseInt(b);
            return `${coef * exp}x^${exp - 1}`;
        });
    } catch(e) {
        derivada = "Error al derivar";
    }

    document.getElementById("derivada").textContent = derivada;
});
