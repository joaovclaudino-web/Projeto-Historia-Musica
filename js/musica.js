document.getElementById("form-musica").addEventListener("submit", async (e) => {
  e.preventDefault();
  const artista = document.getElementById("artista").value;
  const musica = document.getElementById("musica").value;

  try {
    const resposta = await fetch(`https://api.lyrics.ovh/v1/${artista}/${musica}`);
    const dados = await resposta.json();
    document.getElementById("resultado").innerText = dados.lyrics || "Letra não encontrada.";
  } catch (error) {
    document.getElementById("resultado").innerText = "Erro ao buscar letra.";
  }
});
