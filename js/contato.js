document.getElementById("cep").addEventListener("blur", async () => {
  const cep = document.getElementById("cep").value.replace(/\D/g, "");
  if (cep.length === 8) {
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();
      if (!dados.erro) {
        document.getElementById("endereco").value = `${dados.logradouro}, ${dados.bairro}, ${dados.localidade} - ${dados.uf}`;
      } else {
        alert("CEP não encontrado.");
      }
    } catch {
      alert("Erro ao consultar CEP.");
    }
  }
});

document.getElementById("form-contato").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const cep = document.getElementById("cep").value.trim();

  if (nome === "" || cep === "") {
    document.getElementById("mensagem").innerText = "Preencha todos os campos obrigatórios.";
    return;
  }
  document.getElementById("mensagem").innerText = "Formulário enviado com sucesso!";
});
