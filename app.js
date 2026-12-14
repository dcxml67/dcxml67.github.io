import { profile, projects, copy, matches } from './content.js';

let language = 'en';
let filter = 'all';
let currentStage = 0;
let simulationTimer;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const t = () => copy[language];

function renderLanguage() {
  document.documentElement.lang = language;
  document.title = language === 'en' ? 'dcxml67 — Web applications & data systems' : 'dcxml67 — Aplikacje webowe i systemy danych';
  $$('[data-copy]').forEach(node => { node.textContent = t()[node.dataset.copy] ?? ''; });
  $$('[data-nav-label]').forEach(node => { node.textContent = t().nav[Number(node.dataset.navLabel)]; });
  $$('[data-screen-label]').forEach(node => { node.textContent = t().screens[Number(node.dataset.screenLabel)]; });
  $('#language').innerHTML = language === 'en' ? 'PL <span aria-hidden="true">↗</span>' : 'EN <span aria-hidden="true">↗</span>';
  $('#language').setAttribute('aria-label', language === 'en' ? 'Switch to Polish' : 'Przełącz na angielski');
  $('#match-search').placeholder = t().search;
  $('#match-search').setAttribute('aria-label', t().search);
  $('#features').innerHTML = t().features.map((item, index) => `<div><span>0${index + 1}</span>${item}</div>`).join('');
  renderFilters(); renderMatches(); renderStages(); selectStage(currentStage);
  const active = $('#system-map .map-node.active');
  if (active) showNode(active.dataset.node);
  renderContacts();
}
function renderContacts() {
  const links = [['GitHub', profile.github], ['LinkedIn', profile.linkedin], ['Email', profile.email && `mailto:${profile.email}`], ['CV', profile.cv]];
  $('#contact-links').innerHTML = links.filter(([, url]) => url).map(([label, url]) => `<a class="contact-link" href="${url}" ${url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${label}<span>↗</span></a>`).join('');
}
function renderFilters() {
  $('#filters').innerHTML = ['all', 'won', 'lost', 'refunded'].map(key => `<button type="button" data-filter="${key}" class="${filter === key ? 'active' : ''}" aria-pressed="${filter === key}">${t()[key]}</button>`).join('');
  $$('#filters button').forEach(button => button.addEventListener('click', () => { filter = button.dataset.filter; renderFilters(); renderMatches(); }));
}
function renderMatches() {
  const query = $('#match-search').value.toLowerCase().trim();
  const visible = matches.filter(match => (filter === 'all' || match.status === filter) && `${match.a} ${match.b} ${match.event} ${match.tour}`.toLowerCase().includes(query));
  $('#match-list').innerHTML = visible.length ? visible.map(match => `<div class="match-row"><small>${match.tour}</small><strong>${match.a} <span aria-hidden="true">/</span> ${match.b}</strong><span class="event">${match.event} · ${match.surface}</span><span class="odds">${match.odds}</span><span class="status ${match.status}">${t()[match.status]}</span></div>`).join('') : `<div class="match-row">${language === 'en' ? 'No synthetic matches found.' : 'Nie znaleziono meczów demonstracyjnych.'}</div>`;
}
const stageData = [
  '{ "page": "synthetic match", "tour": "ATP" }',
  '{ "playerA": "Alex Rowan", "playerB": "Milo Chen" }',
  '{ "id": "demo-001", "valid": true, "duplicate": false }',
  '{ "pick": "home", "odds": 1.84, "status": "won" }',
  '{ "format": "PostgreSQL SQL", "rows": 1 }'
];
function renderStages() {
  $('#pipeline-track').innerHTML = t().stages.map((label, index) => `<button type="button" class="stage ${index === currentStage ? 'active' : ''}" data-stage="${index}" aria-pressed="${index === currentStage}"><span>0${index + 1}</span><strong>${label}</strong></button>`).join('');
  $$('#pipeline-track button').forEach(button => button.addEventListener('click', () => { stopSimulation(); selectStage(Number(button.dataset.stage)); }));
}
function selectStage(index) {
  currentStage = index;
  $$('#pipeline-track .stage').forEach((node, i) => { node.classList.toggle('active', i === index); node.classList.toggle('complete', i < index); node.setAttribute('aria-pressed', String(i === index)); });
  $('#stage-name').textContent = t().stages[index];
  $('#stage-detail').textContent = t().stageDetails[index];
  $('#stage-json').textContent = stageData[index];
}
function stopSimulation() { if (simulationTimer) clearInterval(simulationTimer); simulationTimer = undefined; $('#run-simulation').disabled = false; }
function runSimulation() {
  stopSimulation(); selectStage(0);
  if (reducedMotion.matches) { selectStage(4); return; }
  $('#run-simulation').disabled = true;
  simulationTimer = setInterval(() => { if (currentStage === 4) { stopSimulation(); return; } selectStage(currentStage + 1); }, 850);
}
const nodeDetails = {
  scraper: { en: 'Standalone collection, parsing and dataset preparation in TypeScript. This diagram does not make live requests.', pl: 'Osobny zbiór narzędzi TypeScript do zbierania, parsowania i przygotowania danych. Diagram nie wykonuje żądań.' },
  ingest: { en: 'A protected Next.js API route receives and validates daily match snapshots.', pl: 'Chroniona trasa API Next.js odbiera i sprawdza dzienne snapshoty meczów.' },
  app: { en: 'Next.js serves the interface and API. Prisma stores application records in PostgreSQL.', pl: 'Next.js obsługuje interfejs i API. Prisma zapisuje dane aplikacji w PostgreSQL.' }
};
function showNode(key) { $$('#system-map .map-node').forEach(node => node.classList.toggle('active', node.dataset.node === key)); $('#map-detail').textContent = nodeDetails[key][language]; }
function showScreen(index) {
  $$('.gallery-card').forEach((card, i) => card.classList.toggle('active', i === index));
  const content = $('#preview-content');
  const labels = t().screens;
  content.innerHTML = `<div class="preview-illustration"><span class="overline">POINTEDGE / ${String(index + 1).padStart(2, '0')}</span><h3>${labels[index]}</h3><p>${[t().pointDesc, t().architectureText, t().demoLead][index]}</p><div class="preview-bars" aria-hidden="true">${[55,83,70,100,63,88,75,92,67].map(height => `<i style="height:${height}%"></i>`).join('')}</div></div>`;
  $('#preview').showModal();
}
function init() {
  renderLanguage(); showNode('ingest');
  $('#language').addEventListener('click', () => { language = language === 'en' ? 'pl' : 'en'; renderLanguage(); });
  $('#match-search').addEventListener('input', renderMatches);
  $('#run-simulation').addEventListener('click', runSimulation);
  $('#reset-simulation').addEventListener('click', () => { stopSimulation(); selectStage(0); });
  $$('.gallery-card').forEach((card, index) => card.addEventListener('click', () => showScreen(index)));
  $('#close-preview').addEventListener('click', () => $('#preview').close());
  $('#preview').addEventListener('click', event => { if (event.target === $('#preview')) $('#preview').close(); });
  $$('#system-map .map-node').forEach(node => node.addEventListener('click', () => showNode(node.dataset.node)));
  const menu = $('#mobile-menu');
  $('#menu-toggle').addEventListener('click', () => { menu.hidden = !menu.hidden; $('#menu-toggle').setAttribute('aria-expanded', String(!menu.hidden)); });
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', () => { menu.hidden = true; $('#menu-toggle').setAttribute('aria-expanded', 'false'); }));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
  $$('.reveal').forEach(node => revealObserver.observe(node));
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { $$('.desktop-nav a').forEach(link => link.classList.toggle('active', link.dataset.nav === entry.target.id)); } }), { rootMargin: '-30% 0px -60% 0px' });
  ['home','about','projects','technologies','contact'].forEach(id => navObserver.observe(document.getElementById(id)));
  if (!reducedMotion.matches) $('#home').addEventListener('pointermove', event => { const rect = $('#home').getBoundingClientRect(); $('#home .hero-art').style.setProperty('--mx', `${(event.clientX - rect.width / 2) * .012}px`); $('#home .hero-art').style.setProperty('--my', `${(event.clientY - rect.height / 2) * .012}px`); });
}
init();
