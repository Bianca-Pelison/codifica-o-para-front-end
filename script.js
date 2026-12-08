const equipamentos = [
    {
        id: "R-01",
        nome: "Robô KUKA",
        setor: "Montagem",
        status: "Falha",
        temperatura: "85°C",
        vibracao: "Alta",
        producao: "120 peças/h",
        especificacoes: ["Marca: KUKA", "Modelo: KR 210", "Ano: 2022"],
        historico: ["Temperatura acima do limite", "Falha no motor"]
    },
    {
        id: "R-02",
        nome: "Robô ABB",
        setor: "Soldagem",
        status: "Atenção",
        temperatura: "72°C",
        vibracao: "Média",
        producao: "150 peças/h",
        especificacoes: ["Marca: ABB", "Modelo: IRB 2600", "Ano: 2023"],
        historico: ["Vibração acima do normal"]
    },
    {
        id: "P-04",
        nome: "Prensa Industrial",
        setor: "Produção",
        status: "Falha",
        temperatura: "90°C",
        vibracao: "Alta",
        producao: "80 peças/h",
        especificacoes: ["Marca: Schuler", "Modelo: P-400", "Ano: 2021"],
        historico: ["Temperatura elevada", "Parada inesperada"]
    },
    {
        id: "R-05",
        nome: "Robô FANUC",
        setor: "Montagem",
        status: "Ok",
        temperatura: "55°C",
        vibracao: "Baixa",
        producao: "180 peças/h",
        especificacoes: ["Marca: FANUC", "Modelo: M-20iA", "Ano: 2024"],
        historico: ["Nenhum alerta registrado"]
    },
    {
        id: "C-06",
        nome: "Cabine de Pintura",
        setor: "Pintura",
        status: "Ok",
        temperatura: "40°C",
        vibracao: "Baixa",
        producao: "100 peças/h",
        especificacoes: ["Marca: Industrial", "Modelo: CP-600", "Ano: 2022"],
        historico: ["Equipamento funcionando normalmente"]
    },
    {
        id: "R-07",
        nome: "Robô Yaskawa",
        setor: "Soldagem",
        status: "Atenção",
        temperatura: "70°C",
        vibracao: "Média",
        producao: "140 peças/h",
        especificacoes: ["Marca: Yaskawa", "Modelo: GP180", "Ano: 2023"],
        historico: ["Necessita de verificação"]
    }
];

function recuperarDados(nome) {
    try {
        return JSON.parse(localStorage.getItem(nome)) || [];
    } catch {
        return [];
    }
}

let ordens = recuperarDados("ordens");
let comunicados = recuperarDados("comunicados");

function trocarTela(id) {
    document.querySelectorAll(".tela").forEach(function(tela) {
        tela.classList.remove("ativa");
    });

    document.getElementById(id).classList.add("ativa");
}

function mostrarEquipamentos(lista) {
    const area = document.getElementById("listaEquipamentos");
    const mensagem = document.getElementById("mensagemVazia");

    area.innerHTML = "";

    if (lista.length === 0) {
        mensagem.style.display = "block";
        return;
    }

    mensagem.style.display = "none";

    lista.forEach(function(equipamento) {
        const card = document.createElement("div");
        card.className = "card";

        const titulo = document.createElement("h3");
        titulo.textContent = equipamento.nome;

        const id = document.createElement("p");
        id.textContent = "Código: " + equipamento.id;

        const setor = document.createElement("p");
        setor.textContent = "Setor: " + equipamento.setor;

        const status = document.createElement("p");
        status.textContent = "Status: " + equipamento.status;
        status.className = equipamento.status.toLowerCase();

        const botao = document.createElement("button");
        botao.textContent = "Ver detalhes";

        botao.addEventListener("click", function() {
            abrirDetalhes(equipamento.id);
        });

        card.appendChild(titulo);
        card.appendChild(id);
        card.appendChild(setor);
        card.appendChild(status);
        card.appendChild(botao);

        area.appendChild(card);
    });
}

function atualizarIndicadores() {
    document.getElementById("totalOk").textContent =
        equipamentos.filter(e => e.status === "Ok").length;

    document.getElementById("totalAtencao").textContent =
        equipamentos.filter(e => e.status === "Atenção").length;

    document.getElementById("totalFalha").textContent =
        equipamentos.filter(e => e.status === "Falha").length;
}

function filtrarEquipamentos() {
    const busca = document.getElementById("busca").value.toLowerCase();
    const setor = document.getElementById("filtroSetor").value;
    const status = document.getElementById("filtroStatus").value;

    const resultado = equipamentos.filter(function(equipamento) {
        const nomeEncontrado =
            equipamento.nome.toLowerCase().includes(busca) ||
            equipamento.id.toLowerCase().includes(busca);

        const setorEncontrado =
            setor === "" || equipamento.setor === setor;

        const statusEncontrado =
            status === "" || equipamento.status === status;

        return nomeEncontrado && setorEncontrado && statusEncontrado;
    });

    mostrarEquipamentos(resultado);
}

function limparFiltros() {
    document.getElementById("busca").value = "";
    document.getElementById("filtroSetor").value = "";
    document.getElementById("filtroStatus").value = "";

    mostrarEquipamentos(equipamentos);
}

function abrirDetalhes(id) {
    const equipamento = equipamentos.find(function(item) {
        return item.id === id;
    });

    if (!equipamento) return;

    trocarTela("tela2");

    document.getElementById("detalheNome").textContent = equipamento.nome;

    document.getElementById("detalheIdentificacao").textContent =
        "Código: " + equipamento.id + " | Setor: " + equipamento.setor;

    document.getElementById("detalheDescricao").textContent =
        "Status: " + equipamento.status + " | Produção: " + equipamento.producao;

    document.getElementById("detalheTemperatura").textContent =
        equipamento.temperatura;

    document.getElementById("detalheCorrente").textContent =
        equipamento.corrente;

    document.getElementById("detalheCiclos").textContent =
        equipamento.ciclos;

    document.getElementById("detalheVibracao").textContent =
        equipamento.vibracao;

    const tabela = document.getElementById("tabelaEspecificacoes");
    tabela.innerHTML = "";

    equipamento.especificacoes.forEach(function(item) {
        const linha = document.createElement("tr");
        const partes = item.split(":");

        const coluna1 = document.createElement("td");
        coluna1.textContent = partes[0];

        const coluna2 = document.createElement("td");
        coluna2.textContent = partes[1] || "";

        linha.appendChild(coluna1);
        linha.appendChild(coluna2);

        tabela.appendChild(linha);
    });

    const historico = document.getElementById("historicoAlertas");
    historico.innerHTML = "";

    equipamento.historico.forEach(function(item) {
        const paragrafo = document.createElement("p");
        paragrafo.textContent = item;

        historico.appendChild(paragrafo);
    });

    document.getElementById("selecionarAtivo").value = id;
}

document.getElementById("formOS").addEventListener("submit", function(event) {
    event.preventDefault();

    const solicitante = document.getElementById("solicitante").value.trim();
    const email = document.getElementById("emailOS").value.trim();
    const telefone = document.getElementById("telefoneOS").value.replace(/\D/g, "");
    const diagnostico = document.getElementById("diagnosticoOS").value.trim();

    if (telefone.length < 10) {
        alert("Informe um telefone válido.");
        return;
    }

    if (diagnostico.length < 15) {
        alert("O diagnóstico precisa ter pelo menos 15 caracteres.");
        return;
    }

    const ordem = {
        numero: "OS-" + Date.now(),
        equipamento: document.getElementById("equipamentoOS").value,
        prioridade: document.getElementById("prioridadeOS").value,
        solicitante: solicitante,
        email: email,
        telefone: telefone,
        diagnostico: diagnostico,
        data: new Date().toLocaleDateString("pt-BR")
    };

    ordens.push(ordem);

    localStorage.setItem("ordens", JSON.stringify(ordens));

    document.getElementById("mensagemOS").textContent =
        "Ordem de serviço cadastrada com sucesso!";

    this.reset();

    localStorage.removeItem("rascunhoOS");

    mostrarOrdens();
});

function mostrarOrdens() {
    const lista = document.getElementById("listaOS");
    lista.innerHTML = "";

    ordens.forEach(function(ordem) {
        const item = document.createElement("div");
        item.className = "card";

        const titulo = document.createElement("h3");
        titulo.textContent = ordem.numero;

        const equipamento = document.createElement("p");
        equipamento.textContent = "Equipamento: " + ordem.equipamento;

        const prioridade = document.createElement("p");
        prioridade.textContent = "Prioridade: " + ordem.prioridade;

        const solicitante = document.createElement("p");
        solicitante.textContent = "Solicitante: " + ordem.solicitante;

        item.appendChild(titulo);
        item.appendChild(equipamento);
        item.appendChild(prioridade);
        item.appendChild(solicitante);

        lista.appendChild(item);
    });
}

function salvarRascunho() {
    const rascunho = {
        equipamento: document.getElementById("equipamentoOS").value,
        prioridade: document.getElementById("prioridadeOS").value,
        solicitante: document.getElementById("solicitante").value,
        email: document.getElementById("emailOS").value,
        telefone: document.getElementById("telefoneOS").value,
        diagnostico: document.getElementById("diagnosticoOS").value
    };

    localStorage.setItem("rascunhoOS", JSON.stringify(rascunho));
}

function recuperarRascunho() {
    const rascunho = recuperarDados("rascunhoOS");

    if (Array.isArray(rascunho)) return;

    document.getElementById("equipamentoOS").value = rascunho.equipamento || "";
    document.getElementById("prioridadeOS").value = rascunho.prioridade || "";
    document.getElementById("solicitante").value = rascunho.solicitante || "";
    document.getElementById("emailOS").value = rascunho.email || "";
    document.getElementById("telefoneOS").value = rascunho.telefone || "";
    document.getElementById("diagnosticoOS").value = rascunho.diagnostico || "";
}

document.getElementById("formComunicado").addEventListener("submit", function(event) {
    event.preventDefault();

    const comunicado = {
        titulo: document.getElementById("tituloComunicado").value.trim(),
        categoria: document.getElementById("categoriaComunicado").value,
        responsavel: document.getElementById("responsavelComunicado").value.trim(),
        texto: document.getElementById("textoComunicado").value.trim(),
        data: new Date().toLocaleDateString("pt-BR")
    };

    comunicados.push(comunicado);

    localStorage.setItem("comunicados", JSON.stringify(comunicados));

    this.reset();

    mostrarComunicados();
});

function mostrarComunicados() {
    const lista = document.getElementById("listaComunicados");
    lista.innerHTML = "";

    comunicados.forEach(function(comunicado) {
        const item = document.createElement("div");
        item.className = "card";

        const titulo = document.createElement("h3");
        titulo.textContent = comunicado.titulo;

        const categoria = document.createElement("p");
        categoria.textContent = "Categoria: " + comunicado.categoria;

        const responsavel = document.createElement("p");
        responsavel.textContent = "Responsável: " + comunicado.responsavel;

        const texto = document.createElement("p");
        texto.textContent = comunicado.texto;

        item.appendChild(titulo);
        item.appendChild(categoria);
        item.appendChild(responsavel);
        item.appendChild(texto);

        lista.appendChild(item);
    });
}

document.getElementById("busca").addEventListener("input", filtrarEquipamentos);
document.getElementById("filtroSetor").addEventListener("change", filtrarEquipamentos);
document.getElementById("filtroStatus").addEventListener("change", filtrarEquipamentos);

document.getElementById("formOS").addEventListener("input", salvarRascunho);

mostrarEquipamentos(equipamentos);
atualizarIndicadores();
mostrarOrdens();
mostrarComunicados();
recuperarRascunho();