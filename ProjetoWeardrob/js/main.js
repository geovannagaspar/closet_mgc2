// main.js

// Seleciona elementos do DOM
const addItemBtn = document.getElementById('add-item');
const closetGrid = document.getElementById('closet-grid');

// Função para criar card de item
function createCard(item) {
    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
        <img src="${item.imageUrl || 'https://via.placeholder.com/300'}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description || 'Sem descrição'}</p>
    `;

    return card;
}

// Função para carregar itens
export async function loadCloset(supabase) {
    closetGrid.innerHTML = '<p class="loading">Carregando seu guarda-roupa de luxo...</p>';

    try {
        const { data, error } = await supabase
            .from('closet_items')
            .select('*');

        if (error) {
            closetGrid.innerHTML = `<p class="loading">Erro ao carregar itens: ${error.message}</p>`;
            return;
        }

        closetGrid.innerHTML = '';

        if (data.length === 0) {
            closetGrid.innerHTML = `<p class="loading">Nenhum item encontrado.</p>`;
            return;
        }

        data.forEach(item => {
            const card = createCard(item);
            closetGrid.appendChild(card);
        });
    } catch (err) {
        closetGrid.innerHTML = `<p class="loading">Erro inesperado: ${err.message}</p>`;
    }
}

// Botão para adicionar item (abre modal)
addItemBtn.addEventListener('click', () => {
    alert('Aqui você pode abrir um modal para adicionar um item (a implementar)');
});