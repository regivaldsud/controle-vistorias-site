document.documentElement.classList.add('js');

// menu no celular
const botaoMenu = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const abrirMenu = (aberto) => {
  menu.classList.toggle('aberto', aberto);
  botaoMenu.setAttribute('aria-expanded', String(aberto));
};
botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });

// abas das telas
const abas = [...document.querySelectorAll('.abas [role="tab"]')];
const tela = document.getElementById('tela');
const legenda = document.getElementById('tela-leg');
function escolher(aba) {
  for (const a of abas) {
    a.setAttribute('aria-selected', String(a === aba));
    a.tabIndex = a === aba ? 0 : -1;
  }
  tela.src = `img/${aba.dataset.img}.webp`;
  tela.alt = aba.dataset.leg;
  legenda.textContent = aba.dataset.leg;
}
abas.forEach((aba, i) => {
  aba.tabIndex = i === 0 ? 0 : -1;
  aba.addEventListener('click', () => escolher(aba));
  aba.addEventListener('keydown', (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!passo) return;
    e.preventDefault();
    const proxima = abas[(i + passo + abas.length) % abas.length];
    escolher(proxima);
    proxima.focus();
  });
});

// ampliar imagem; no celular, um toque alterna entre inteira e tamanho real
const zoom = document.getElementById('zoom');
const rolagem = zoom.querySelector('.zoom-rol');
const grande = rolagem.querySelector('img');
document.addEventListener('click', (e) => {
  const alvo = e.target.closest('.amplia');
  if (!alvo) return;
  const img = alvo.querySelector('img');
  grande.src = img.src;
  grande.alt = img.alt;
  rolagem.classList.remove('cheia');
  zoom.showModal();
});
grande.addEventListener('click', () => {
  if (grande.naturalWidth > 1000) rolagem.classList.toggle('cheia');
});
