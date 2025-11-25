<<<<<<< HEAD
// ---- CAMPOS PRINCIPAIS ----
const InputNumero1 = document.getElementById('numero01');
const InputNumero2 = document.getElementById('numero02');

const botaoSomar = document.getElementById('somaBtn');
const botaoSub = document.getElementById('subBtn');
const botaoMult = document.getElementById('multBtn');
const botaoDiv = document.getElementById('divBtn');
const botaoPorcent = document.getElementById('porcentBtn');
const botaoRaiz = document.getElementById('raizBtn');

const Resultado = document.getElementById('resultadoValor');
const historicoLista = document.getElementById('historico');

// ---- HISTÓRICO ----
function salvarNoHistorico(operacao, n1, n2, resultado) {
    const calculo = { operacao, n1, n2, resultado };
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    historico.unshift(calculo); // adiciona no topo
    localStorage.setItem("historicoCalc", JSON.stringify(historico));
    atualizarHistorico();
}

function atualizarHistorico() {
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    historicoLista.innerHTML = "";

    historico.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${item.operacao}</strong>: ${item.n1} e ${item.n2} = 
            <span style="color: green">${item.resultado}</span>
            <button class="usarBtn" data-index="${index}">Usar</button>
        `;
        historicoLista.appendChild(li);
    });

    document.querySelectorAll(".usarBtn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.dataset.index;
            usarResultado(idx);
        });
    });
}

function usarResultado(index) {
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    const item = historico[index];
    InputNumero1.value = item.resultado;
    InputNumero2.value = 0;
    Resultado.textContent = item.resultado;
}

// ---- PEGAR VALORES ----
function pegarValores() {
    return {
        n1: parseFloat(InputNumero1.value) || 0,
        n2: parseFloat(InputNumero2.value) || 0
    };
}

// ---- OPERAÇÕES ----
function calcular(operacao) {
    const { n1, n2 } = pegarValores();
    let resultado = 0;

    switch (operacao) {
        case "+":
            resultado = n1 + n2;
            break;
        case "-":
            resultado = n1 - n2;
            break;
        case "*":
            resultado = n1 * n2;
            break;
        case "/":
            resultado = n1 / n2;
            break;
        case "%":
            resultado = (n1 * n2) / 100; // regra padrão: n1 % de n2
            break;
        case "√":
            resultado = Math.sqrt(n1);
            break;
    }

    Resultado.textContent = resultado.toLocaleString("pt-BR");
    salvarNoHistorico(operacao, n1, n2, resultado);
}

// ---- BOTÕES ----
botaoSomar.addEventListener('click', () => calcular("+"));
botaoSub.addEventListener('click', () => calcular("-"));
botaoMult.addEventListener('click', () => calcular("*"));
botaoDiv.addEventListener('click', () => calcular("/"));
botaoPorcent.addEventListener('click', () => calcular("%"));
botaoRaiz.addEventListener('click', () => calcular("√"));

// ---- SUPORTE AO TECLADO ----
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key) || key === ".") {
        // adiciona números ao foco atual
        if (document.activeElement === InputNumero1 || document.activeElement === InputNumero2)
            return; // deixa o input agir normalmente

        InputNumero1.value += key;
        return;
    }

    const mapOperadores = {
        "+": "+",
        "-": "-",
        "*": "*",
        "/": "/",
        "%": "%",
    };

    if (mapOperadores[key]) {
        calcular(mapOperadores[key]);
    }

    if (key === "Enter") {
        calcular("+"); // padrão: soma
    }
});

// ---- CARREGAR HISTÓRICO AO INICIAR ----
atualizarHistorico();
=======
// ---- CAMPOS PRINCIPAIS ----
const InputNumero1 = document.getElementById('numero01');
const InputNumero2 = document.getElementById('numero02');

const botaoSomar = document.getElementById('somaBtn');
const botaoSub = document.getElementById('subBtn');
const botaoMult = document.getElementById('multBtn');
const botaoDiv = document.getElementById('divBtn');
const botaoPorcent = document.getElementById('porcentBtn');
const botaoRaiz = document.getElementById('raizBtn');

const Resultado = document.getElementById('resultadoValor');
const historicoLista = document.getElementById('historico');

// ---- HISTÓRICO ----
function salvarNoHistorico(operacao, n1, n2, resultado) {
    const calculo = { operacao, n1, n2, resultado };
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    historico.unshift(calculo); // adiciona no topo
    localStorage.setItem("historicoCalc", JSON.stringify(historico));
    atualizarHistorico();
}

function atualizarHistorico() {
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    historicoLista.innerHTML = "";

    historico.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${item.operacao}</strong>: ${item.n1} e ${item.n2} = 
            <span style="color: green">${item.resultado}</span>
            <button class="usarBtn" data-index="${index}">Usar</button>
        `;
        historicoLista.appendChild(li);
    });

    document.querySelectorAll(".usarBtn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.dataset.index;
            usarResultado(idx);
        });
    });
}

function usarResultado(index) {
    let historico = JSON.parse(localStorage.getItem("historicoCalc")) || [];
    const item = historico[index];
    InputNumero1.value = item.resultado;
    InputNumero2.value = 0;
    Resultado.textContent = item.resultado;
}

// ---- PEGAR VALORES ----
function pegarValores() {
    return {
        n1: parseFloat(InputNumero1.value) || 0,
        n2: parseFloat(InputNumero2.value) || 0
    };
}

// ---- OPERAÇÕES ----
function calcular(operacao) {
    const { n1, n2 } = pegarValores();
    let resultado = 0;

    switch (operacao) {
        case "+":
            resultado = n1 + n2;
            break;
        case "-":
            resultado = n1 - n2;
            break;
        case "*":
            resultado = n1 * n2;
            break;
        case "/":
            resultado = n1 / n2;
            break;
        case "%":
            resultado = (n1 * n2) / 100; // regra padrão: n1 % de n2
            break;
        case "√":
            resultado = Math.sqrt(n1);
            break;
    }

    Resultado.textContent = resultado.toLocaleString("pt-BR");
    salvarNoHistorico(operacao, n1, n2, resultado);
}

// ---- BOTÕES ----
botaoSomar.addEventListener('click', () => calcular("+"));
botaoSub.addEventListener('click', () => calcular("-"));
botaoMult.addEventListener('click', () => calcular("*"));
botaoDiv.addEventListener('click', () => calcular("/"));
botaoPorcent.addEventListener('click', () => calcular("%"));
botaoRaiz.addEventListener('click', () => calcular("√"));

// ---- SUPORTE AO TECLADO ----
document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (!isNaN(key) || key === ".") {
        // adiciona números ao foco atual
        if (document.activeElement === InputNumero1 || document.activeElement === InputNumero2)
            return; // deixa o input agir normalmente

        InputNumero1.value += key;
        return;
    }

    const mapOperadores = {
        "+": "+",
        "-": "-",
        "*": "*",
        "/": "/",
        "%": "%",
    };

    if (mapOperadores[key]) {
        calcular(mapOperadores[key]);
    }

    if (key === "Enter") {
        calcular("+"); // padrão: soma
    }
});

// ---- CARREGAR HISTÓRICO AO INICIAR ----
atualizarHistorico();
>>>>>>> ecde44398ae8c753b6e2afabe6aa32bde7459aa1
