function login() {
  const nome = document.getElementById("nome").value;
  const senha = document.getElementById("senha").value;
  const erro = document.getElementById("erro");

  // login fictício (exemplo)
  if (nome === "admin" && senha === "1234") {
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("painel").classList.remove("hidden");

    document.getElementById("msg").innerText =
      "Olá, " + nome + "! Bem-vindo ao seu painel bancário.";
  } else {
    erro.innerText = "Nome ou senha incorretos!";
  }
}

function logout() {
  document.getElementById("loginBox").classList.remove("hidden");
  document.getElementById("painel").classList.add("hidden");

  document.getElementById("nome").value = "";
  document.getElementById("senha").value = "";
  document.getElementById("erro").innerText = "";
}