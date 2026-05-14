const NUM1 = document.getElementById("num1");
const NUM2 = document.getElementById("num2");
const RESULTADO = document.getElementById("resultado");

function calcularSumaRango() {
    const n1 = parseInt(NUM1.value);
    const n2 = parseInt(NUM2.value);

    if (isNaN(n1) || isNaN(n2)) {
        RESULTADO.innerText = "⚠️ Por favor, introduce ambos números";
    } else {
        const inicio = Math.min(n1, n2);
        const fin = Math.max(n1, n2);

        let sumaAcumulada = 0;
        let operacionTexto = "";

        for (let i = inicio; i <= fin; i++) {
            sumaAcumulada += i;
            operacionTexto += i + (i < fin ? " + " : "");
        }

        RESULTADO.innerHTML = `
            <span class="block text-xs text-blue-400 uppercase mb-1">Cálculo realizado:</span>
            <span class="block text-slate-500 text-sm mb-2">${operacionTexto}</span>
            <span class="text-2xl font-black text-blue-900">Resultado: ${sumaAcumulada}</span>
        `;
    }
}
