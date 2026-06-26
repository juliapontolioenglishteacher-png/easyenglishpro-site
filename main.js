/* ═══════════════════════════════════════════════════
   NAVEGAÇÃO — 100% INTERNA, SEM HREF ABSOLUTO
   Todos os links usam data-goto="nome-da-secao"
   O browser nunca vê href com hash que possa ser reescrito
═══════════════════════════════════════════════════ */

/* ── UTILITÁRIO DE SCROLL ── */
function goTo(id) {
  var el = document.getElementById(id);
  if (!el) return;
  var navH = 64; // altura do menu fixo
  var top  = el.getBoundingClientRect().top + window.pageYOffset - navH - 8;
  window.scrollTo({ top: top, behavior: 'smooth' });
}

/* ── DELEGAÇÃO GLOBAL: captura QUALQUER clique em [data-goto] ── */
document.addEventListener('click', function(e) {
  var el = e.target.closest('[data-goto]');
  if (!el) return;
  e.preventDefault();
  e.stopPropagation();
  var id = el.getAttribute('data-goto');
  goTo(id);
  closeMob();
}, true); /* capture phase — antes do browser processar o link */

/* ── 1. MOBILE MENU ── */
var hbg = document.getElementById('hbg');
var mob = document.getElementById('mob');

hbg.addEventListener('click', function() {
  mob.classList.toggle('open');
});

function closeMob() {
  mob.classList.remove('open');
}

document.addEventListener('click', function(e) {
  if (!hbg.contains(e.target) && !mob.contains(e.target)) closeMob();
});

/* ── 2. ACTIVE NAV HIGHLIGHT ── */
var navAs  = document.querySelectorAll('.nl-links [data-goto]');
var secIds = ['quem-somos','filosofia','metodologia','aula',
              'produtos','experiencia','diferenciais','futuro','diagnostico'];

var io = new IntersectionObserver(function(entries) {
  entries.forEach(function(en) {
    if (!en.isIntersecting) return;
    navAs.forEach(function(a) {
      a.classList.toggle('on', a.getAttribute('data-goto') === en.target.id);
    });
  });
}, { rootMargin: '-60px 0px -55% 0px', threshold: 0 });

secIds.forEach(function(id) {
  var el = document.getElementById(id);
  if (el) io.observe(el);
});

/* ── 3. FLOATING CTA — aparece após sair da capa ── */
var fcta   = document.getElementById('fcta');
var capaEl = document.getElementById('capa');

var capaObs = new IntersectionObserver(function(entries) {
  fcta.classList.toggle('hide', entries[0].isIntersecting);
}, { threshold: 0.25 });
capaObs.observe(capaEl);

/* ── 4. FADE-UP (elementos marcados com .fade-up) ── */
var fuObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(en) {
    if (en.isIntersecting) {
      en.target.classList.add('vis');
      fuObs.unobserve(en.target);
    }
  });
}, { threshold: 0.07 });

document.querySelectorAll('.fade-up').forEach(function(el) {
  fuObs.observe(el);
});

/* ── 5. STAGGER em grids ── */
var staggerObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(en) {
    if (!en.isIntersecting) return;
    var cards = en.target.querySelectorAll(
      '.card,.pil,.sc,.pc,.jc,.dc,.toc-c,.cap-st,.ds,.fi'
    );
    cards.forEach(function(c, i) {
      c.style.transitionDelay = (i * 55) + 'ms';
      c.style.opacity  = '0';
      c.style.transform = 'translateY(18px)';
      c.style.transition = 'opacity .5s ease, transform .5s ease';
      requestAnimationFrame(function() {
        requestAnimationFrame(function() {
          c.style.opacity   = '1';
          c.style.transform = 'translateY(0)';
        });
      });
    });
    staggerObs.unobserve(en.target);
  });
}, { threshold: 0.05 });

document.querySelectorAll(
  '.g2,.g3,.g4,.g2s,.toc-g,.sg,.jg,.fg,.dg,.cap-stats'
).forEach(function(el) {
  staggerObs.observe(el);
});