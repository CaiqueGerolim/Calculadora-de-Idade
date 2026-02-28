document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("campo-form");
    formulario.addEventListener("submit", processarFormulario);
    carregarUsuarios();
});

function processarFormulario(event) {
    event.preventDefault();

    const dadosUsuario = pegarValores();

    const classificacao = calcularIdade(dadosUsuario.dia, dadosUsuario.mes, dadosUsuario.ano);
    const idadeFinal = classificacao.ano


    const usuarioFinal = {
        nome: dadosUsuario.nome,
        dia: dadosUsuario.dia,
        mes: dadosUsuario.mes,
        ano: dadosUsuario.ano,
        idade: idadeFinal,
        faixaEtaria: classificarIdade(idadeFinal),
        dataCadastro: new Date().toLocaleString("pt-BR")
    };


    cadastrarUsuario(usuarioFinal);
    carregarUsuarios();

    document.getElementById("campo-form").reset();
}

function pegarValores() {
    const nome = document.getElementById("nome").value.trim();
    const ano = parseInt(document.getElementById("ano-nascimento").value);
    const mes = parseInt(document.getElementById("mes-nascimento").value);
    const dia = parseInt(document.getElementById("dia-nascimento").value);

    return { nome, ano, mes, dia };
}


function calcularIdade(diaNascimento, mesNascimento, anoNascimento) {
    let dataAtual = new Date();
    let diaAtual = dataAtual.getDate();
    let mesAtual = dataAtual.getMonth() + 1;
    let anoAtual = dataAtual.getFullYear();

    let ano = anoAtual - anoNascimento;
    let mes = mesAtual - mesNascimento;
    let dia = diaAtual - diaNascimento;

    if (dia < 0) {
        mes--;
        dia += 30;
    }

    if (mes < 0) {
        ano--;
        mes += 12;
    }

    return { ano, mes, dia };
}

function classificarIdade(idade) {
    if (idade < 13) return "Criança";
    if (idade < 18) return "Adolescente";
    if (idade < 66) return "Adulto";
    if (idade > 65) return "Idoso";

    return "Inválido";
}

function cadastrarUsuario(usuario) {
    let lista = [];
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    if (dadosSalvos) {
        lista = JSON.parse(dadosSalvos);
    }

    lista.push(usuario);

    localStorage.setItem(
        "usuariosCadastrados",
        JSON.stringify(lista)
    );
}

function carregarUsuarios() {
    const tabela = document.getElementById("corpo-tabela");
    const dadosSalvos = localStorage.getItem("usuariosCadastrados");

    let lista = dadosSalvos ? JSON.parse(dadosSalvos) : [];

    if (lista.length === 0) {
        tabela.innerHTML = `
            <tr class="linha-mensagem">
                <td colspan="6">Nenhum registro encontrado!</td>
            </tr>
        `;
        return;
    }

    montarTabela(lista);
}



function montarTabela(lista) {
    const tabela = document.getElementById("corpo-tabela");
    let linhas = "";

    lista.forEach(function (pessoa) {
        linhas += `
        <tr>
        <td>${pessoa.nome}</td>
        <td>${pessoa.dia}/${pessoa.mes}/${pessoa.ano}</td>
        <td>${pessoa.idade}</td>
        <td>${pessoa.faixaEtaria}</td>
        </tr>
        `;
    });

    tabela.innerHTML = linhas;
}

function deletarRegistros() {
    if (confirm("Deseja Realmente apagar todo o historico?")) {
        localStorage.removeItem("usuariosCadastrados");
        carregarUsuarios();
    }
}