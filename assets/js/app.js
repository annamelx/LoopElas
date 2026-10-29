
// LOOPELAS — APENAS DEMONSTRAÇÃO FRONT-END (SEM BACKEND)
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const mentoras = [
    { id: 1, nome: 'Luiza Mendes', area: 'Programação e lógica', experiencia: '5º período de Computação', interesse: 'programacao', descricao: 'Pode apoiar nas primeiras disciplinas de programação.' },
    { id: 2, nome: 'Marina Costa', area: 'Dados e Power BI', experiencia: 'Graduanda e monitora', interesse: 'dados', descricao: 'Compartilha conhecimentos sobre análise de dados.' },
    { id: 3, nome: 'Camila Rocha', area: 'Design e UX', experiencia: 'Designer e mentora voluntária', interesse: 'design', descricao: 'Ajuda a descobrir caminhos no design de interfaces.' }
];
let mentoraAtual = null;
let estado = 'sem'; // sem, pendente, ativa, interrompida
let interesse = 'programacao';

function atualizarTema(tema) {
    document.documentElement.dataset.theme = tema;
    try { localStorage.setItem('loopelas-tema', tema); } catch (_) { /* armazenamento opcional */ }
    $$('.theme-btn').forEach(btn => btn.classList.toggle('selected', btn.dataset.theme === tema));
    $('#themeToggle').textContent = tema === 'dark' ? '☀ Tema claro' : '☾ Tema escuro';
}
let temaSalvo = 'dark';
try { temaSalvo = localStorage.getItem('loopelas-tema') || 'dark'; } catch (_) {}
atualizarTema(temaSalvo);
$$('[data-theme]').filter(el => el.tagName === 'BUTTON').forEach(btn => {
    btn.addEventListener('click', () => atualizarTema(btn.dataset.theme));
});
$('#themeToggle').addEventListener('click', () => atualizarTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

$('#menuBtn').addEventListener('click', () => {
    const panel = $('#menuPanel');
    panel.hidden = !panel.hidden;
    $('#menuBtn').setAttribute('aria-expanded', String(!panel.hidden));
});
$$('#menuPanel a').forEach(link => link.addEventListener('click', () => {
    $('#menuPanel').hidden = true;
    $('#menuBtn').setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', (event) => {
    if (!event.target.closest('.menu-wrapper')) {
        $('#menuPanel').hidden = true;
        $('#menuBtn').setAttribute('aria-expanded', 'false');
    }
});

function entrar(tipo) {
    $('#site').hidden = true;
    $('#app').hidden = false;
    $('#sidebar').classList.remove('open');
    mostrarTela(tipo === 'mentor' ? 'mentorPanel' : 'dashboard');
    window.scrollTo(0, 0);
}
function sair() {
    $('#site').hidden = false;
    $('#app').hidden = true;
    window.scrollTo(0, 0);
}
$$('[data-enter]').forEach(btn => btn.addEventListener('click', () => entrar(btn.dataset.enter)));
$('#returnBtn').addEventListener('click', sair);

const nomesTelas = {dashboard:'Minha jornada', mentors:'Encontrar mentoras', connection:'Conexão Contínua', mentorPanel:'Área da mentora'};
function mostrarTela(tela) {
    $$('.app-screen').forEach(sec => sec.hidden = sec.id !== tela);
    $$('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.screen === tela));
    $('#screenName').textContent = nomesTelas[tela];
    $('#sidebar').classList.remove('open');
    window.scrollTo(0, 0);
}
$$('[data-screen]').forEach(btn => btn.addEventListener('click', () => mostrarTela(btn.dataset.screen)));
$('#sidebarBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

function mentoraRecomendada() {
    return mentoras.find(m => m.interesse === interesse) || mentoras[0];
}
function atualizarSugestao() {
    const m = mentoraRecomendada();
    $('#recommendedName').textContent = m.nome;
    $('#recommendedArea').textContent = m.area;
}
$('#interest').addEventListener('change', (event) => {
    interesse = event.target.value;
    atualizarSugestao();
    mostrarMentoras();
});
$('#recommendBtn').addEventListener('click', () => mostrarTela('mentors'));

function mostrarMentoras() {
    const ordenadas = [...mentoras].sort((a,b) => Number(b.interesse === interesse) - Number(a.interesse === interesse));
    $('#mentorGrid').innerHTML = ordenadas.map(m => `
    <article class="card">
      <div class="avatar">${m.nome[0]}</div>
      <h3>${m.nome}</h3><strong>${m.area}</strong>
      <p>${m.experiencia}</p><p>${m.descricao}</p>
      <button class="btn btn-primary" data-solicitar="${m.id}" ${estado === 'pendente' || estado === 'ativa' ? 'disabled' : ''}>Solicitar mentoria →</button>
    </article>`).join('');
    $$('[data-solicitar]').forEach(btn => btn.addEventListener('click', () => solicitar(Number(btn.dataset.solicitar))));
}
function solicitar(id) {
    mentoraAtual = mentoras.find(m => m.id === id);
    estado = 'pendente';
    atualizarTudo();
    mostrarTela('connection');
}
function aceitar() {
    if (estado !== 'pendente') return;
    estado = 'ativa';
    atualizarTudo();
    mostrarTela('dashboard');
}
function interromper() {
    if (estado !== 'ativa') return;
    estado = 'interrompida';
    atualizarTudo();
    mostrarTela('connection');
}
function reconectar() {
    estado = 'sem';
    mentoraAtual = null;
    atualizarTudo();
    mostrarTela('mentors');
}
function atualizarResumo() {
    const nome = mentoraAtual?.nome || '—';
    $('#summaryName').textContent = nome;
    $('#summaryArea').textContent = mentoraAtual?.area || '—';
    $('#summaryLevel').textContent = mentoraAtual?.experiencia || '—';
    const situacoes = {sem:'Sem conexão', pendente:'Pedido pendente', ativa:'Mentoria ativa', interrompida:'Mentoria encerrada'};
    $('#summaryStatus').textContent = situacoes[estado];
    $('#summaryBadge').textContent = situacoes[estado];
    $('#summaryBtn').textContent = estado === 'ativa' ? 'Ver conexão →' : 'Encontrar mentoras →';
}
$('#summaryBtn').addEventListener('click', () => mostrarTela(estado === 'ativa' ? 'connection' : 'mentors'));

function atualizarConexao() {
    let titulo, texto, botoes;
    if (estado === 'sem') {
        titulo = 'Sua rede está disponível'; texto = 'Encontre alguém para começar a sua jornada.';
        botoes = '<button class="btn btn-primary" id="findMentor">Encontrar mentoras →</button>';
    } else if (estado === 'pendente') {
        titulo = 'Pedido enviado!'; texto = `Você solicitou mentoria com ${mentoraAtual.nome}. Agora veja a simulação na Área da mentora.`;
        botoes = '<button class="btn btn-primary" id="seeMentorPanel">Ir à área da mentora →</button>';
    } else if (estado === 'ativa') {
        titulo = 'Mentoria ativa 💜'; texto = `Sua mentora é ${mentoraAtual.nome}. Você pode simular a perda de contato para demonstrar a Conexão Contínua.`;
        botoes = '<button class="btn btn-outline" id="loseContact">Simular interrupção de contato</button>';
    } else {
        titulo = 'Sua conexão pode continuar'; texto = `A mentoria com ${mentoraAtual.nome} terminou, mas você pode encontrar outra mentora na LoopElas.`;
        botoes = '<button class="btn btn-primary" id="newConnection">Encontrar nova mentora →</button>';
    }
    $('#connectionTitle').textContent = titulo;
    $('#connectionText').textContent = texto;
    $('#connectionButtons').innerHTML = botoes;
    $('#findMentor')?.addEventListener('click', () => mostrarTela('mentors'));
    $('#seeMentorPanel')?.addEventListener('click', () => mostrarTela('mentorPanel'));
    $('#loseContact')?.addEventListener('click', interromper);
    $('#newConnection')?.addEventListener('click', reconectar);
}
function atualizarPainelMentora() {
    if (estado === 'pendente') {
        $('#mentorRequest').innerHTML = `<p><strong>Ana Oliveira</strong> gostaria de receber mentoria com <strong>${mentoraAtual.nome}</strong> em ${mentoraAtual.area}.</p><button id="acceptRequest" class="btn btn-primary">Aceitar solicitação</button>`;
        $('#acceptRequest').addEventListener('click', aceitar);
    } else if (estado === 'ativa') {
        $('#mentorRequest').innerHTML = `<p>Pedido aceito! Mentoria de Ana Oliveira com ${mentoraAtual.nome} está ativa.</p>`;
    } else {
        $('#mentorRequest').textContent = 'Nenhuma solicitação pendente no momento.';
    }
}
function atualizarTudo() {
    atualizarSugestao();
    mostrarMentoras();
    atualizarResumo();
    atualizarConexao();
    atualizarPainelMentora();
}
$$('[data-checkin]').forEach(btn => btn.addEventListener('click', () => {
    const opcao = btn.dataset.checkin;
    $('#checkinMessage').textContent = opcao === 'Estou indo bem' ? 'Que bom! Sua rede continua disponível quando precisar.' : opcao === 'Preciso de apoio nos estudos' ? 'Você pode buscar uma mentora com experiência na sua área.' : 'Você pode solicitar uma nova conexão sempre que desejar.';
}));
$('#restartBtn').addEventListener('click', () => {
    mentoraAtual = null;
    estado = 'sem';
    interesse = 'programacao';
    $('#interest').value = interesse;
    $('#checkinMessage').textContent = 'Escolha uma opção para ver como a plataforma responderia.';
    atualizarTudo();
    mostrarTela('dashboard');
});
atualizarTudo();
