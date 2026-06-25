/* ===========================
    Script do Portfólio
    Matheus Almeida Gomes - RU:3309946
    Disciplina:  Aplicação Web e Móveis 
=========================== */

"use strict";

// Variável para controlar qual tema está ativo
var temaEscuro = false;

/* ===========================
    Função: alternarTema
    Alterna entre o tema claro e o tema escuro
    Manipula os estilos via DOM (element.style)
     ===========================*/
function alternarTema() {
    var corpo = document.body;
    var secoes = document.getElementsByTagName("section");
    var btn = document.getElementById("btnTema");
    var rodape = document.querySelector("footer");

    if (!temaEscuro) {
        // Aplicar tema escuro no corpo da página
        corpo.style.backgroundColor = "#1a1a1a";
        corpo.style.color = "#f0f0f0";

        // Mudar o fundo de todas as seções usando laço for
        for (var i = 0; i < secoes.length; i++) {
            secoes[i].style.backgroundColor = "#2d2d2d";
            secoes[i].style.borderColor = "#444444";
            secoes[i].style.color = "#f0f0f0";
        }

        // Mudar o fundo das células da tabela
        var celulas = document.getElementsByTagName("td");
        for (var j = 0; j < celulas.length; j++) {
            celulas[j].style.backgroundColor = "#2d2d2d";
            celulas[j].style.color = "#f0f0f0";
        }

        // Mudar texto e cor do rodapé
        rodape.style.backgroundColor = "#111111";

        // Atualizar o texto do botão
        btn.innerHTML = "Modo Claro";

        temaEscuro = true;

    } else {
        // Voltar ao tema claro
        corpo.style.backgroundColor = "#f0f0f0";
        corpo.style.color = "#333333";

        // Restaurar o fundo das seções
        for (var i = 0; i < secoes.length; i++) {
            secoes[i].style.backgroundColor = "#ffffff";
            secoes[i].style.borderColor = "#cccccc";
            secoes[i].style.color = "#333333";
        }

        // Remover estilos das células para o CSS voltar a controlar
        var celulas = document.getElementsByTagName("td");
        for (var j = 0; j < celulas.length; j++) {
            celulas[j].style.backgroundColor = "";
            celulas[j].style.color = "";
        }

        // Restaurar cor do rodapé
        rodape.style.backgroundColor = "#2c3e50";

        // Atualizar o texto do botão
        btn.innerHTML = "Modo Escuro";

        temaEscuro = false;
    }
}

/* ===========================
    Função: validarFormulario
    Valida os campos do formulário de contato
    e simula o envio exibindo uma mensagem
 ===========================*/

function validarFormulario() {
    // Pegar os valores dos campos pelo ID
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var mensagem = document.getElementById("mensagem").value;
    var msgEnvio = document.getElementById("msgEnvio");

    // Limpar mensagem anterior
    msgEnvio.innerHTML = "";

    // Validação do campo Nome
    if (nome == "") {
        alert("Por favor, preencha o campo Nome.");
        return;
    }

    // Validação do campo E-mail
    if (email == "") {
        alert("Por favor, preencha o campo E-mail.");
        return;
    }

    // Verificar se o e-mail contém @ usando split
    var partesEmail = email.split("@");
    if (partesEmail.length < 2) {
        alert("Por favor, digite um e-mail válido.");
        return;
    }

    // Validação do campo Mensagem
    if (mensagem == "") {
        alert("Por favor, preencha o campo Mensagem.");
        return;
    }

    // Se passou em todas as validações, simular o envio
    msgEnvio.innerHTML = "Mensagem enviada com sucesso! Obrigado, " + nome + ". Entraremos em contato em breve.";
    msgEnvio.style.color = "green";

    // Limpar os campos do formulário após o envio
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";
}
