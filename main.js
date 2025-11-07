// --- 1. Dados dos Produtos ---
const produtos = [
    {   id: 1, 
        imagem: "images/sonhos.png",
        descricao: "Sonho doce de leite", 
        preco: 9.90 },
    {   id: 2, 
        imagem: "images/esfihas.jpg",
        descricao: "Esfiha carne", 
        preco: 9.90 },
    {   id: 3, 
        imagem: "images/paofrances.jpg",
        descricao: "Pão salgado", 
        preco: 9.90 },
    {   id: 4, 
        imagem: "images/paodoce.jpg",
        descricao: "Pão doce", 
        preco: 9.90 },
    {   id: 5, 
        imagem: "images/charutinho.jpg",
        descricao: "charutinho", 
        preco: 9.90}
];

// --- 2. Funções de Carrinho (Usando localStorage) ---

/**
 * Carrega os itens do carrinho armazenados no localStorage.
 * @returns {Array} Lista de produtos no carrinho.
 */
function carregarCarrinho() {
    const carrinhoJSON = localStorage.getItem('carrinho');
    return carrinhoJSON ? JSON.parse(carrinhoJSON) : [];
}

/**
 * Salva a lista de itens do carrinho no localStorage.
 * @param {Array} carrinho Lista de produtos a serem salvos.
 */
function salvarCarrinho(carrinho) {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

/**
 * Adiciona um produto ao carrinho.
 * @param {number} produtoId ID do produto a ser adicionado.
 */
function adicionarAoCarrinho(produtoId) {
    const produto = produtos.find(p => p.id === produtoId);
    if (!produto) return;

    let carrinho = carregarCarrinho();
    
    // Verifica se o produto já existe no carrinho
    const itemExistente = carrinho.find(item => item.id === produtoId);

    if (itemExistente) {
        // Se existir, incrementa a quantidade
        itemExistente.quantidade += 1;
    } else {
        // Se não existir, adiciona como um novo item
        carrinho.push({ ...produto, quantidade: 1 });
    }

    salvarCarrinho(carrinho);
    alert(`"${produto.descricao}" adicionado(a) ao carrinho!`);
}

// --- 3. Funções da Vitrine (Executada apenas em index.html) ---

/**
 * Cria o HTML para exibir a vitrine de produtos.
 */
function renderizarVitrine() {
    const vitrineDiv = document.getElementById('vitrine');

    // Se o elemento vitrine não existir (página carrinho.html), não faz nada.
    if (!vitrineDiv) return;

    vitrineDiv.innerHTML = ''; // Limpa o conteúdo

    produtos.forEach(produto => {
        const produtoDiv = document.createElement('div');
        produtoDiv.className = 'produto';
        
        produtoDiv.innerHTML = `
            <img style="max-width: 200px;  max-height: auto;" src="${produto.imagem}">        
            <p>  <strong>código: ${produto.id}</p><h3>${produto.descricao}</h3>
            <p>  <strong>Preço:</strong>      R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <button   class="btn-carrinho" data-id="${produto.id}">Adicionar ao Carrinho</button>
        `;
        
        vitrineDiv.appendChild(produtoDiv);
    });

    // Adiciona o event listener para os botões de adicionar
    document.querySelectorAll('.btn-carrinho').forEach(button => {
        button.addEventListener('click', (event) => {
            const produtoId = parseInt(event.target.dataset.id);
            adicionarAoCarrinho(produtoId);
        });
    });
}

// --- 4. Inicialização ---

// Executa a função de renderizar apenas na página index.html
if (document.getElementById('vitrine')) {
    renderizarVitrine();
}

// Exporta funções para uso em carrinho.html (Se você usasse módulos, seria mais limpo, 
// mas para um setup simples, deixamos as funções globais).
// Para o carrinho.html, vamos criar uma função específica lá, mas usaremos 'carregarCarrinho' se for necessário.