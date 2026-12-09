/* BELLA BELEZA — JAVASCRIPT SIMPLES
   Este ficheiro controla a disponibilidade, o formulário e o administrador.
*/

/* Lista de serviços e profissional responsável por cada um. */
var servicos = {
    "Corte de cabelo": "Ana",
    "Penteado": "Ana",
    "Manicure": "Celina",
    "Pedicure": "Celina",
    "Limpeza facial": "Rosa"
};

/* Lê as marcações guardadas neste navegador. */
function lerMarcacoes() {
    var dados = localStorage.getItem("marcacoesBella");
    if (dados === null) {
        return [];
    }
    return JSON.parse(dados);
}

/* Guarda novamente a lista de marcações. */
function guardarMarcacoes(lista) {
    localStorage.setItem("marcacoesBella", JSON.stringify(lista));
}

/* EVENTO 1: CHANGE — mostra o profissional ao escolher um serviço. */
var campoServico = document.getElementById("servicoVaga");
if (campoServico) {
    campoServico.addEventListener("change", function () {
        var profissional = servicos[campoServico.value];
        var resultado = document.getElementById("resultadoVaga");

        if (profissional) {
            resultado.textContent = "Este serviço será realizado por " + profissional + ".";
        } else {
            resultado.textContent = "Escolha um serviço.";
        }
    });
}

/* EVENTO 2: CLICK — verifica se o profissional tem vaga nessa data e hora. */
var botaoVaga = document.getElementById("botaoVaga");
if (botaoVaga) {
    botaoVaga.addEventListener("click", function () {
        var servico = document.getElementById("servicoVaga").value;
        var data = document.getElementById("dataVaga").value;
        var hora = document.getElementById("horaVaga").value;
        var resultado = document.getElementById("resultadoVaga");

        if (servico === "" || data === "" || hora === "") {
            resultado.textContent = "Preencha o serviço, a data e a hora.";
            resultado.style.color = "red";
            return;
        }

        var profissional = servicos[servico];
        var lista = lerMarcacoes();
        var existe = false;

        for (var i = 0; i < lista.length; i++) {
            if (lista[i].profissional === profissional &&
                lista[i].data === data &&
                lista[i].hora === hora &&
                lista[i].estado !== "Cancelada") {
                existe = true;
            }
        }

        if (existe) {
            resultado.textContent = "Não existe vaga nesse horário. Escolha outra hora.";
            resultado.style.color = "red";
        } else {
            resultado.textContent = "Existe vaga! Profissional: " + profissional + ".";
            resultado.style.color = "green";
        }
    });
}

/* EVENTO 3: SUBMIT — valida e regista o formulário de contacto/marcação. */
var formulario = document.getElementById("formularioContacto");
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        var nome = document.getElementById("nome").value.trim();
        var email = document.getElementById("email").value.trim();
        var telefone = document.getElementById("telefone").value.trim();
        var servico = document.getElementById("servico").value;
        var local = document.getElementById("local").value;
        var data = document.getElementById("data").value;
        var hora = document.getElementById("hora").value;
        var endereco = document.getElementById("endereco").value.trim();
        var resposta = document.getElementById("respostaFormulario");
        var erro = "";

        if (nome === "") {
            erro = "Introduza o seu nome.";
        }  else if (telefone.length !== 9 || isNaN(Number(telefone)))  {
            erro = "Introduza um email válido.";
        } else if (telefone.length !== 9 || isNaN(Number(telefone))) {
            erro = "O telefone deve ter exactamente 9 dígitos.";
        } else if (servico === "" || local === "" || data === "" || hora === "") {
            erro = "Preencha todos os campos obrigatórios.";
        } else if (local === "Ao domicílio" && endereco === "") {
            erro = "Indique o endereço para o atendimento ao domicílio.";
        }

        /* Confirma se o mesmo profissional já tem marcação nessa data e hora. */
        if (erro === "") {
            var profissionalEscolhido = servicos[servico];
            var marcacoesExistentes = lerMarcacoes();

            for (var j = 0; j < marcacoesExistentes.length; j++) {
                if (marcacoesExistentes[j].profissional === profissionalEscolhido &&
                    marcacoesExistentes[j].data === data &&
                    marcacoesExistentes[j].hora === hora &&
                    marcacoesExistentes[j].estado !== "Cancelada") {
                    erro = "Esse profissional já tem uma marcação nessa data e hora. Escolha outro horário.";
                }
            }
        }

        /* Só se impede o envio quando existe um erro. */
        if (erro !== "") {
            evento.preventDefault();
            resposta.textContent = erro;
            resposta.style.color = "red";
        } else {
            var profissional = servicos[servico];
            var lista = lerMarcacoes();
            var novaMarcacao = {
                nome: nome,
                email: email,
                telefone: telefone,
                servico: servico,
                profissional: profissional,
                local: local,
                endereco: endereco,
                data: data,
                hora: hora,
                estado: "Pendente"
            };

            lista.push(novaMarcacao);
            guardarMarcacoes(lista);

            resposta.textContent = "Pedido registado! " + profissional +
                " será o profissional responsável. Estado: pendente de confirmação.";
            resposta.style.color = "green";
        }
    });
}

/* Mostra os pedidos na área do administrador. */
function mostrarMarcacoes() {
    var lista = lerMarcacoes();
    var area = document.getElementById("marcacoesAdmin");
    var resumo = document.getElementById("resumoAdmin");

    resumo.textContent = "Total de pedidos: " + lista.length + ".";
    area.innerHTML = "";

    if (lista.length === 0) {
        area.textContent = "Ainda não existem marcações neste navegador.";
    }

    for (var i = 0; i < lista.length; i++) {
        var caixa = document.createElement("article");
        caixa.innerHTML = "<h3>" + lista[i].nome + " — " + lista[i].estado + "</h3>" +
            "<p>Telefone: " + lista[i].telefone + "</p>" +
            "<p>Serviço: " + lista[i].servico + "</p>" +
            "<p>Profissional: " + lista[i].profissional + "</p>" +
            "<p>Data: " + lista[i].data + " às " + lista[i].hora + "</p>" +
            "<p>Local: " + lista[i].local + " " + lista[i].endereco + "</p>" +
            "<button class='botao' onclick='alterarEstado(" + i + ", &quot;Confirmada&quot;)'>Confirmar</button> " +
            "<button class='botao' onclick='alterarEstado(" + i + ", &quot;Cancelada&quot;)'>Cancelar</button>";
        area.appendChild(caixa);
    }
}

/* Altera o estado de uma marcação na área do administrador. */
function alterarEstado(indice, estado) {
    var lista = lerMarcacoes();
    lista[indice].estado = estado;
    guardarMarcacoes(lista);
    mostrarMarcacoes();
}

/* Acesso simples de demonstração à área do administrador. */
var botaoAdmin = document.getElementById("entrarAdmin");
if (botaoAdmin) {
    botaoAdmin.addEventListener("click", function () {
        var senha = document.getElementById("senhaAdmin").value;
        var erro = document.getElementById("erroAdmin");

        if (senha === "1234") {
            document.getElementById("conteudoAdmin").hidden = false;
            erro.textContent = "";
            mostrarMarcacoes();
        } else {
            erro.textContent = "Palavra-passe incorrecta.";
        }
    });
}
