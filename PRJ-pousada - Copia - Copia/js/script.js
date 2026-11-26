function visualizarDados() {
    var nome = document.getElementById("txName").value;
    var email = document.getElementById("txEmail").value;

    var genero = document.querySelector('input[name="genero"]:checked');
    var generoSelecionado = genero ? genero.value : "Não selecionado";

    var estado = document.getElementById("estado").value;
    var nascimento = document.getElementById("txNascimento").value;

    const opcoesAtividades = [];
    var atividades = document.querySelectorAll('input[name="atividades[]"]:checked');
    atividades.forEach(checkbox => {
        opcoesAtividades.push(checkbox.value);
    });     

    var nome1 = document.getElementById("pNome");
    nome1.innerHTML = "Nome: " + nome;
    
    var email1 = document.getElementById("pEmail");
    email1.innerHTML = "E-mail: " + email;
    
    var nascimento1 = document.getElementById("pNascimento");
    nascimento1.innerHTML = "Data de Nascimento: " + nascimento;
    
    var genero1 = document.getElementById("pGenero");
    genero1.innerHTML = "Gênero: " + generoSelecionado;
    
    var estado1 = document.getElementById("pEstado");
    estado1.innerHTML = "Estado: " + estado;
    
    var atividades1 = document.getElementById("pAtividades");
    atividades1.innerHTML = "Atividades que pratica: " + opcoesAtividades.join(", ");
}
