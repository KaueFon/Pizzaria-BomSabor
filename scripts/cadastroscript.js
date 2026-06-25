function validarFormulario(event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  let nome = document.getElementById("nome").value.trim();
  let telefone = document.getElementById("telefone").value.trim();
  let endereco = document.getElementById("endereco").value.trim();
  let complemento = document.getElementById("complemento").value.trim();
  let residencia = document.querySelector('input[name="residencia"]:checked');
  let observacao = document.getElementById("observacao").value.trim();
  let entrega = document.querySelector('input[name="entrega"]:checked');

  if (nome && telefone && endereco && residencia && entrega) {
    
    const dadosPedido = {
      nome: nome,
      telefone: telefone,
      endereco: endereco,
      complemento: complemento || "Não informado",
      residencia: residencia.value,
      observacao: observacao || "Nenhuma",
      entrega: entrega.value
    };

    localStorage.setItem("pedidoRecente", JSON.stringify(dadosPedido));

    window.location.href = "finalizado.html";

  } else {
    alert("Preencha os campos obrigatórios: nome, telefone, endereço e escolha retirada ou delivery.");
  }
}