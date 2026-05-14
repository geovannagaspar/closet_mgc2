// api.js

// Substitua pelas suas credenciais do Supabase
const SUPABASE_URL = 'https://seu-projeto.supabase.co';
const SUPABASE_ANON_KEY = 'sua_chave_anonima_aqui';

export const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Importa e carrega os itens
import { loadCloset } from './main.js';

document.addEventListener('DOMContentLoaded', () => {
    loadCloset(supabase);
});