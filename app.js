(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    document.body.classList.add('enhanced');
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    $$('.reveal').forEach(el => revealObserver.observe(el));
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) $$('.desktop-nav a').forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    }), { rootMargin: '-15% 0px -55% 0px' });
    ['essencia', 'servicos', 'processo'].forEach(id => navObserver.observe(document.getElementById(id)));
  }
  let scheduled = false;
  const updateProgress = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    $('.scroll-progress').style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
    scheduled = false;
  };
  const scheduleProgress = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); } };
  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress, { passive: true });
  updateProgress();
  $('#year').textContent = new Date().getFullYear();

  const menuButton = $('.menu-toggle');
  const menu = $('#mobile-menu');
  const closeMenu = () => { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Abrir menu'); };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menu.hidden = expanded;
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
  });
  $$('#mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('click', event => { if (!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !menu.hidden) { closeMenu(); menuButton.focus(); } });

  const hero = $('.hero');
  const statue = $('.hero-statue');
  hero.addEventListener('pointermove', event => {
    if (reducedMotion.matches || event.pointerType !== 'mouse' || window.innerWidth < 801) return;
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    statue.style.transform = `translate(${x * 14}px, ${y * 9}px)`;
  });
  hero.addEventListener('pointerleave', () => { statue.style.transform = ''; });

  const serviceItems = $$('.service-item');
  serviceItems.forEach(item => item.addEventListener('toggle', () => {
    if (!item.open) return;
    serviceItems.forEach(other => { if (other !== item) other.open = false; });
    $('#service-illustration use').setAttribute('href', '#' + item.dataset.art);
    $('.service-art-label').textContent = item.dataset.artLabel;
  }));

  const steps = [
    { caption: 'TUDO COMEÇA COM ESCUTA', title: 'Primeiro, a gente\nconhece você.', text: 'Conversamos sobre seu negócio, seu momento e seus objetivos. É dessa troca que nasce uma estratégia com a sua identidade.', art: 'column' },
    { caption: 'PARCERIA COM CLAREZA', title: 'Alinhamento para\nvoar em sintonia.', text: 'Formalizamos a parceria e alinhamos o escopo do projeto. Assim, cada lado sabe o que esperar e como vamos construir juntos.', art: 'connection' },
    { caption: 'UM CAMINHO COM INTENÇÃO', title: 'Sua essência vira\ndireção criativa.', text: 'Mapeamos a marca e organizamos a estratégia e o calendário editorial. Cada conteúdo passa a ter um propósito dentro da sua comunicação.', art: 'target' },
    { caption: 'CONSTRUÍDO A QUATRO MÃOS', title: 'A sua visão faz\nparte do processo.', text: 'Apresentamos o planejamento e os conteúdos para sua avaliação. Trocamos ideias e alinhamos os detalhes antes de seguir.', art: 'asterisk' },
    { caption: 'HORA DE DAR VIDA ÀS IDEIAS', title: 'Da sua rotina\npara boas histórias.', text: 'Captamos os conteúdos previstos na estratégia e cuidamos da edição. Um olhar atento ao que torna o seu negócio único.', art: 'connection' },
    { caption: 'SUA MARCA EM MOVIMENTO', title: 'Conteúdo pronto.\nConexões à vista.', text: 'Programamos as postagens com legendas otimizadas e uma comunicação consistente. Sua presença ganha ritmo e continuidade.', art: 'column' },
    { caption: 'CADA VOO ENSINA ALGO NOVO', title: 'Analisar, aprender\ne ir mais longe.', text: 'Acompanhamos as métricas e analisamos os resultados para ajustar a estratégia. A evolução faz parte de cada etapa do trabalho.', art: 'growth' }
  ];

  const stepButtons = $$('.process-tabs [role="tab"]');

  function activateStep(index, focus = false) {
    const step = steps[index];
    stepButtons.forEach((button, i) => { button.setAttribute('aria-selected', String(i === index)); button.tabIndex = i === index ? 0 : -1; });
    $('#process-panel').setAttribute('aria-labelledby', `step-${index}`);
    $('#step-caption').textContent = step.caption;
    $('#step-title').replaceChildren(...step.title.split('\n').flatMap((line, i) => i ? [document.createElement('br'), document.createTextNode(line)] : [document.createTextNode(line)]));
    $('#step-description').textContent = step.text;
    $('.process-image use').setAttribute('href', '#' + step.art);
    $('.current-step').textContent = String(index + 1).padStart(2, '0');
    $('.step-progress-track i').style.width = `${(index + 1) / steps.length * 100}%`;
    if (focus) stepButtons[index].focus();
  }
  stepButtons.forEach((button, i) => {
    button.addEventListener('click', () => activateStep(i));
    button.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % steps.length;
      if (event.key === 'ArrowLeft') next = (i - 1 + steps.length) % steps.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = steps.length - 1;
      if (next !== undefined) { event.preventDefault(); activateStep(next, true); }
    });
  });

  const quotes = [
    { text: 'Bruno esse vídeo de hoje deu super certo. Algumas pessoas estão vindo me dizer que o vídeo está aparecendo para eles através do explore e anúncio.', name: 'Júlia / Duda Fashion', initials: 'DF' },
    { text: 'Amigo, obrigada pela dedicação das edições dos vídeos, pois a minha página está uma vitrine. Agora não tenho receio algum de fazer a divulgação dos meus trabalhos.', name: 'Parceira Olympia', initials: 'O' },
    { text: 'A edição deste vídeo ficou excelente, parabéns aos envolvidos!!', name: 'Pietra', initials: 'P' }
  ];
  let quoteIndex = 0;
  function showQuote(index) {
    quoteIndex = (index + quotes.length) % quotes.length;
    const quote = quotes[quoteIndex];
    $('#quote-text').textContent = quote.text;
    $('#quote-name').textContent = quote.name;
    $('.quote-avatar').textContent = quote.initials;
    $('#quote-count').textContent = `${quoteIndex + 1} / ${quotes.length}`;
    $$('.quote-dots button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === quoteIndex)));
  }
  $('#quote-prev').addEventListener('click', () => showQuote(quoteIndex - 1));
  $('#quote-next').addEventListener('click', () => showQuote(quoteIndex + 1));
  $$('[data-quote]').forEach(button => button.addEventListener('click', () => showQuote(Number(button.dataset.quote))));

  const dialog = $('#brief-dialog');
  let opener = null;
  $$('[data-brief]').forEach(button => button.addEventListener('click', () => {
    opener = button;
    closeMenu();
    dialog.showModal();
    document.body.classList.add('modal-open');
  }));
  const closeDialog = () => dialog.close();
  $('.dialog-close').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDialog(); } });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');

    const form = $('#brief-form');
    form.reset();

    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.setCustomValidity('');
    });

    opener?.focus();
  });

  const briefForm = $('#brief-form');

  briefForm.addEventListener('input', event => {
    if (event.target instanceof HTMLInputElement) {
      event.target.setCustomValidity('');
    }
  });

  briefForm.addEventListener('submit', event => {
    event.preventDefault();

    // Evita que campos obrigatórios contenham apenas espaços.
    for (const fieldName of ['name', 'brand', 'email']) {
      const field = briefForm.elements.namedItem(fieldName);

      field.value = field.value.trim();
      field.setCustomValidity(
          field.value ? '' : 'Preencha este campo para continuar.'
      );
    }

    if (!briefForm.reportValidity()) return;

    const data = new FormData(briefForm);

    const name = String(data.get('name') || '').trim();
    const brand = String(data.get('brand') || '').trim();
    const email = String(data.get('email') || '').trim();
    const goal = String(data.get('goal') || '').trim();

    let instagram = String(data.get('instagram') || '').trim();

    // Acrescenta @ quando a pessoa informa somente o usuário.
    if (instagram && /^[a-zA-Z0-9._]+$/.test(instagram)) {
      instagram = `@${instagram}`;
    }

    const message = [
      'Olá, Olympia! Vim pelo site e gostaria de conversar.',
      '',
      `Meu nome: ${name}`,
      `Meu negócio: ${brand}`,
      `Instagram: ${instagram || 'Não informado'}`,
      `E-mail: ${email}`,
      '',
      `O que quero conquistar: ${goal}`,
      '',
      'Gostaria de entender como a Olympia pode ajudar meu negócio.'
    ].join('\n');

    const whatsappNumber = '5571991299435';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
  briefForm.querySelector('button[type="submit"]').disabled = false;
})();