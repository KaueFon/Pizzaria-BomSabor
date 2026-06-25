    document.addEventListener("DOMContentLoaded", function() {

      const dadosString = localStorage.getItem("pedidoRecente");

      if (dadosString) {
        const pedido = JSON.parse(dadosString);

        const container = document.getElementById("detalhes-pedido");
        container.innerHTML = `
          <div class="info-grupo"><strong>Nome:</strong> <p>${pedido.nome}</p></div>
          <div class="info-grupo"><strong>Telefone:</strong> <p>${pedido.telefone}</p></div>
          <div class="info-grupo"><strong>Endereço de Entrega:</strong> <p>${pedido.endereco} (${pedido.residencia.toUpperCase()})</p></div>
          <div class="info-grupo"><strong>Complemento:</strong> <p>${pedido.complemento}</p></div>
          <div class="info-grupo"><strong>Método de Envio:</strong> <p>${pedido.entrega === 'delivery' ? 'Delivery' : 'Retirada'}</p></div>
          <div class="info-grupo"><strong>Observações:</strong> <p>${pedido.observacao}</p></div>
        `;
      } else {
        document.getElementById("detalhes-pedido").innerHTML = "<p>Nenhum pedido recente encontrado.</p>";
      }
    });