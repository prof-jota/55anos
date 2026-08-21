const client = window.supabaseClient;

// Ativa os escutadores assim que a página carrega
window.addEventListener('load', () => {
  fetchLeaderboard();
  fetchComments();
  subscribeRealtime();
});

// 1. Salvar Pontuação
async function submitScore() {
  const nameInput = document.getElementById('player-name').value.trim();
  if (!nameInput) return alert("Digite seu nome!");

  const { error } = await client
    .from('ranking')
    .insert([{ nome: nameInput, pontos: score }]);

  if (error) {
    console.error("Erro ao salvar:", error);
    return;
  }

  document.getElementById('score-container').classList.add('hidden');
  document.getElementById('quiz-selection').classList.remove('hidden');
  document.getElementById('player-name').value = '';
}

// 2. Buscar Ranking Atualizado
async function fetchLeaderboard() {
  const { data, error } = await client
    .from('ranking')
    .select('nome, pontos')
    .order('pontos', { ascending: false })
    .limit(10);

  if (error) return console.error(error);

  const list = document.getElementById('leaderboard-list');
  list.innerHTML = '';
  data.forEach((item) => {
    const li = document.createElement('li');
    li.innerText = `${item.nome} — ${item.pontos} pts`;
    list.appendChild(li);
  });
}

// 3. Salvar Comentário
async function addComment() {
  const input = document.getElementById('comment-input');
  const text = input.value.trim();
  if (!text) return;

  const { error } = await client
    .from('comentarios')
    .insert([{ texto: text }]);

  if (!error) input.value = '';
}

// 4. Buscar Comentários
async function fetchComments() {
  const { data, error } = await client
    .from('comentarios')
    .select('texto')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error) return console.error(error);

  const container = document.getElementById('comments-list');
  container.innerHTML = '';
  data.forEach((item) => {
    const p = document.createElement('p');
    p.innerHTML = `<strong>Visitante:</strong> ${item.texto}`;
    container.appendChild(p);
  });
}

// 5. Escutar Mudanças em Tempo Real via WebSockets
function subscribeRealtime() {
  client
    .channel('schema-db-changes')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ranking' }, () => fetchLeaderboard())
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'comentarios' }, () => fetchComments())
    .subscribe();
}
