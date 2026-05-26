const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(event) {

  // Impede recarregamento da página
  event.preventDefault();

  // Captura os valores
  const usuario = document
    .getElementById("usuario")
    .value
    .trim();

  const senha = document
    .getElementById("senha")
    .value
    .trim();

  // Validação simples
  if (usuario === "admin" && senha === "1234") {

    mensagem.style.color = "green";
    mensagem.textContent = "Login realizado com sucesso!";

  } else {

    mensagem.style.color = "red";
    mensagem.textContent = "Usuário ou senha inválidos!";
  }

  // Limpa os campos
  form.reset();

});
