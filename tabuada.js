<<<<<<< HEAD
const inputNumero = document.getElementById('numeroTabuada');
const botaoGerar = document.getElementById('gerarTabuada');
const listaResultado = document.getElementById('resultadoTabuada');

function gerarTabuada() {
    const n = parseInt(inputNumero.value);

    if (isNaN(n)) {
        alert("Digite um número válido!");
        return;
    }

    listaResultado.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const li = document.createElement("li");
        li.textContent = `${n} x ${i} = ${n * i}`;
        listaResultado.appendChild(li);
    }
}

botaoGerar.addEventListener("click", gerarTabuada);
=======
const inputNumero = document.getElementById('numeroTabuada');
const botaoGerar = document.getElementById('gerarTabuada');
const listaResultado = document.getElementById('resultadoTabuada');

function gerarTabuada() {
    const n = parseInt(inputNumero.value);

    if (isNaN(n)) {
        alert("Digite um número válido!");
        return;
    }

    listaResultado.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const li = document.createElement("li");
        li.textContent = `${n} x ${i} = ${n * i}`;
        listaResultado.appendChild(li);
    }
}

botaoGerar.addEventListener("click", gerarTabuada);
>>>>>>> ecde44398ae8c753b6e2afabe6aa32bde7459aa1
