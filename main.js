// Upiti se šalju kao WhatsApp poruka na ovaj broj (međunarodni format, bez + i razmaka)
const WHATSAPP = '381615510798';

// Mobile nav
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

// Header background on scroll (home page)
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Overview feature switcher
const featImg = document.getElementById('featImg');
document.querySelectorAll('.feat').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.feat').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    featImg.src = btn.dataset.img;
    featImg.alt = btn.dataset.alt;
    const cap = document.getElementById('featCap');
    if (cap) cap.textContent = btn.querySelector('p').textContent;
  });
});

// FAQ accordion
document.querySelectorAll('.faq button').forEach(btn => {
  btn.addEventListener('click', () => {
    const open = btn.parentElement.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
});

// Wizard form
const form = document.getElementById('wizard');
if (form) {
  const steps = [...form.querySelectorAll('.step')];
  const dots = [...form.querySelectorAll('.dots i')];
  const data = {};
  let cur = 0;
  const show = i => {
    cur = i;
    steps.forEach((s, n) => s.classList.toggle('active', n === i));
    dots.forEach((d, n) => d.classList.toggle('on', n <= i));
  };
  form.querySelectorAll('.choice').forEach(c => c.addEventListener('click', () => {
    c.parentElement.querySelectorAll('.choice').forEach(x => x.classList.remove('sel'));
    c.classList.add('sel');
    data[c.dataset.name] = c.dataset.value;
    if (cur < steps.length - 1) show(cur + 1);
  }));
  form.querySelectorAll('.back').forEach(b => b.addEventListener('click', () => show(cur - 1)));
  form.querySelectorAll('.next').forEach(b => b.addEventListener('click', () => show(cur + 1)));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const err = document.getElementById('err');
    const btn = document.getElementById('submit');
    const fd = new FormData(form);
    if (!fd.get('ime').trim() || !fd.get('telefon').trim()) {
      err.textContent = 'Unesite ime i broj telefona.';
      return;
    }
    err.textContent = '';
    const lines = [
      'Zdravo! Upit sa sajta Gružanski kamp:',
      '',
      'Plan: ' + (data.tip || '-'),
      'Broj osoba: ' + (data.osobe || '-'),
      'Kada: ' + (data.kada || '-'),
      fd.get('datumi').trim() ? 'Datumi: ' + fd.get('datumi').trim() : '',
      '',
      'Ime: ' + fd.get('ime').trim(),
      'Telefon: ' + fd.get('telefon').trim(),
      fd.get('email').trim() ? 'Email: ' + fd.get('email').trim() : '',
      fd.get('poruka').trim() ? 'Poruka: ' + fd.get('poruka').trim() : ''
    ].filter((l, i, a) => l !== '' || (a[i - 1] && a[i - 1] !== ''));
    const url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n').trim());
    document.getElementById('waLink').href = url;
    steps.forEach(s => s.classList.remove('active'));
    form.querySelector('.dots').style.display = 'none';
    document.getElementById('done').classList.add('show');
    window.open(url, '_blank', 'noopener');
  });
}
