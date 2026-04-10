let cadastro = false;

document.getElementById("toggle").onclick = () =>{
    cadastro = !cadastro;
    document.getElementById("titulo").innerText = cadastro ? "Cadastro" : "Login";
    document.querySelector("button").innerText = cadastro ? "Cadastrar" : "Entrar";
    document.getElementById("toggle").innerText = cadastro
        ? "Já tem conta? Faça login!"
        : "Não tem conta? Cadastre-se!";
    document.getElementById("mensagem").innerText = "";
}

document.getElementById("form").onsubmit = (e) =>{
    e.preventDefault();

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");
   
    mensagem.innerHTML = "";

    if (!email.includes("@") || !email.include(".")){
        mensagem.innerHTML , "<div class = erro'>"
    }

    if(senha.lenght 4){

    }

    if(cadastro){
        localStorage.setItem(email, senha);
    }

}