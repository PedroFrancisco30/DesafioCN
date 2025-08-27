document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("userForm");
  const tabela = document.querySelector("#usersTable tbody");
  const btnLimpar = document.getElementById("limpar");

  // Função para carregar usuários
  function carregarUsuarios() {
    fetch("load_users.php")
      .then((response) => response.text())
      .then((data) => {
        tabela.innerHTML = data;
      })
      .catch((error) => console.error("Erro ao carregar usuários:", error));
  }

  carregarUsuarios();

  // Enviar formulário via Fetch
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = document.getElementById("idade").value.trim();

    if (nome === "" || email === "" || idade === "" || idade <= 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }

    const formData = new FormData();
    formData.append("nome", nome);
    formData.append("email", email);
    formData.append("idade", idade);

    fetch("process.php", {
      method: "POST",
      body: formData,
    })
      .then(() => {
        form.reset();
        carregarUsuarios();
      })
      .catch((error) => console.error("Erro ao salvar usuário:", error));
  });

  // Botão limpar usuários
  btnLimpar.addEventListener("click", () => {
    if (confirm("Tem certeza que deseja apagar todos os registros?")) {
      const formData = new FormData();
      formData.append("limpar", "true");

      fetch("process.php", {
        method: "POST",
        body: formData,
      })
        .then(() => carregarUsuarios())
        .catch((error) => console.error("Erro ao limpar usuários:", error));
    }
  });
});
