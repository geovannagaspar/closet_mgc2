// Configuração do Supabase
const SUPABASE_URL = 'COLE_AQUI_SUA_URL_DO_SUPABASE';
const SUPABASE_ANON_KEY = 'COLE_AQUI_SUA_CHAVE_ANÔNIMA';

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Referência ao container do armário
const wardrobeGrid = document.getElementById('wardrobe-grid');

// Função para carregar itens
async function loadWardrobeItems() {
    wardrobeGrid.innerHTML = '<p class="loading">Carregando itens do armário...</p>';

    const { data, error } = await supabase
        .from('wardrobe') // Nome da tabela no Supabase
        .select('*');

    if (error) {
        wardrobeGrid.innerHTML = `<p class="loading">Erro ao carregar itens: ${error.message}</p>`;
        console.error(error);
        return;
    }

    if (data.length === 0) {
        wardrobeGrid.innerHTML = '<p class="loading">Seu armário está vazio!</p>';
        return;
    }

    // Limpa a mensagem de carregamento
    wardrobeGrid.innerHTML = '';

    // Cria os cards
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.image_url}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description || ''}</p>
        `;
        wardrobeGrid.appendChild(card);
    });
}

// Carrega os itens assim que a página abre
document.addEventListener('DOMContentLoaded', loadWardrobeItems);