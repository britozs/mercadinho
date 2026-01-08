let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

function renderizarCarrinho() {
  const lista = document.getElementById("listaCarrinho");
  const subtotalElem = document.getElementById("subtotal");
  const totalElem = document.getElementById("total");

  lista.innerHTML = "";

  if (carrinho.length === 0) {
    lista.innerHTML = `<p style="text-align:center; padding: 20px; color:#888;">Seu carrinho está vazio 😕</p>`;
    subtotalElem.textContent = "R$ 0,00";
    totalElem.textContent = "R$ 0,00";
    return;
  }

  let subtotal = 0;

  carrinho.forEach((p, i) => {
    const precoNumerico = parseFloat(p.preco) || 0;
    subtotal += precoNumerico;

    const item = document.createElement("div");
    item.classList.add("item-carrinho"); // Usa a classe que configuramos no CSS

    item.innerHTML = `
      <img src="${p.imagem}" alt="${p.nome}" onerror="this.src='https://via.placeholder.com/100?text=Sem+Foto'">
      <div class="info-item">
        <h4>${p.nome}</h4>
        <p>Preço: R$ ${precoNumerico.toFixed(2)}</p>
        <button class="btn-remover" data-index="${i}">🗑️ Remover</button>
      </div>
    `;

    lista.appendChild(item);
  });

  subtotalElem.textContent = `R$ ${subtotal.toFixed(2)}`;
  totalElem.textContent = `R$ ${subtotal.toFixed(2)}`;

  // Reatribui os eventos de clique para os botões remover
  document.querySelectorAll(".btn-remover").forEach(btn => {
    btn.onclick = (e) => {
      const index = e.target.dataset.index;
      removerItem(index);
    };
  });
}

function removerItem(index) {
  const nomeItem = carrinho[index].nome;
  carrinho.splice(index, 1);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
  
  // Chama a função de aviso que você já tem no seu CSS
  if (typeof exibirAviso === "function") {
      exibirAviso(`✅ ${nomeItem} removido!`, "sucesso");
  }
}

// Inicia a renderização ao carregar a página
document.addEventListener("DOMContentLoaded", renderizarCarrinho);