import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAUuZ2Jx63RViinmliq1Xe80hHRZOMqaaI",
  authDomain: "mercadinho-brito.firebaseapp.com",
  databaseURL: "https://mercadinho-brito-default-rtdb.firebaseio.com",
  projectId: "mercadinho-brito",
  storageBucket: "mercadinho-brito.firebasestorage.app",
  messagingSenderId: "1074878692928",
  appId: "1:1074878692928:web:1ff6122f1dba823e56a9a5"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let produtosLocal = [];
// Inicializa o carrinho com o que estiver no localStorage ou vazio
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

/* ===========================
    📥 BUSCAR DADOS DO REALTIME
=========================== */
function carregarProdutos() {
  const container = document.getElementById("produtos");
  const produtosRef = ref(db, 'produtos');

  onValue(produtosRef, (snapshot) => {
    const dados = snapshot.val();
    produtosLocal = [];

    if (dados) {
      Object.keys(dados).forEach(id => {
        produtosLocal.push({ id, ...dados[id] });
      });
      exibirProdutos(produtosLocal);
    } else {
      container.innerHTML = `<p>Nenhum produto encontrado.</p>`;
    }
  });
}

/* ===========================
    🛍️ EXIBIR PRODUTOS NO HTML
=========================== */
function exibirProdutos(lista) {
  const container = document.getElementById("produtos");
  container.innerHTML = "";

  lista.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("produto-card");

    card.innerHTML = `
      <img src="${p.imagem}" alt="${p.nome}" onerror="this.src='https://via.placeholder.com/150'">
      <h3>${p.nome}</h3>
      <p class="preco">R$ ${p.preco ? parseFloat(p.preco).toFixed(2) : "0.00"}</p>
      <p>Estoque: ${p.quantidade || 0}</p>
      <button class="btn-comprar">Adicionar ao carrinho</button>
    `;

    // Adiciona o evento de clique diretamente no botão do card criado
    card.querySelector(".btn-comprar").addEventListener("click", () => adicionarCarrinho(p));
    
    container.appendChild(card);
  });
}

/* ===========================
    🔎 BUSCA E FILTROS
=========================== */
function buscarProdutos() {
    const termo = document.getElementById("txtBuscar").value.toLowerCase();
    const filtrados = produtosLocal.filter(p => p.nome.toLowerCase().includes(termo));
    exibirProdutos(filtrados);
}

/* ===========================
    ➕ CARRINHO COM AVISO VERDE
=========================== */
function adicionarCarrinho(p) {
    if (p.quantidade <= 0) {
        exibirAviso("❌ Produto sem estoque!", "erro");
        return;
    }
    
    carrinho.push(p);
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    
    // Aqui chamamos a função que cria o balão verde
    exibirAviso(`✅ ${p.nome} adicionado ao carrinho!`, "sucesso");
}

// Função que cria o elemento visual na tela
function exibirAviso(mensagem, tipo) {
    const aviso = document.createElement("div");
    aviso.className = `aviso ${tipo}`;
    aviso.textContent = mensagem;
    document.body.appendChild(aviso);

    // Pequeno delay para a animação de entrada funcionar
    setTimeout(() => aviso.classList.add("visivel"), 10);

    // Remove o aviso após 3 segundos
    setTimeout(() => {
        aviso.classList.remove("visivel");
        setTimeout(() => aviso.remove(), 500);
    }, 3000);
}
/* ===========================
    🎞️ CARROSSEL SIMPLES
=========================== */
function configurarCarrossel() {
    const slides = document.querySelector(".slides");
    let index = 0;
    if(!slides) return;

    setInterval(() => {
        index = (index + 1) % 3; 
        slides.style.transform = `translateX(-${index * 100}%)`;
    }, 5000);
}

/* ===========================
    ⚡ EVENTOS
=========================== */
document.getElementById("btnBuscar")?.addEventListener("click", buscarProdutos);
document.getElementById("txtBuscar")?.addEventListener("keyup", (e) => {
    if (e.key === "Enter") buscarProdutos();
});
document.getElementById("btnAtualizar")?.addEventListener("click", () => carregarProdutos());

// Iniciar ao carregar a página
window.addEventListener("DOMContentLoaded", () => {
    carregarProdutos();
    configurarCarrossel();
});