(() => {
  'use strict';

  /* 1. Sombra sutil no cabeçalho ao rolar */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Menu mobile acessível */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
      mobileDrawer.hidden = !isOpen;
    };

    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* 3. Atalho de busca rápida direcionado ao portal oficial mmimob.com.br */
  const portalSearchForm = document.getElementById('portalSearchForm');
  if (portalSearchForm) {
    portalSearchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const purpose = document.getElementById('searchPurpose')?.value === 'aluguel' ? 'aluguel' : 'venda';
      const city = (document.getElementById('searchCity')?.value || '').trim();

      const targetUrl = city
        ? `https://www.mmimob.com.br/629671/${purpose}?cidade=${encodeURIComponent(city)}&bairro=`
        : `https://www.mmimob.com.br/629671/${purpose}/`;

      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* 4. Filtro client-side dos imóveis em destaque */
  const filterChips = document.querySelectorAll('.filter-chip');
  const propertyCards = document.querySelectorAll('#propertiesGrid .property-card');
  const filterStatus = document.getElementById('filterStatus');

  if (filterChips.length && propertyCards.length) {
    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const selected = chip.dataset.filter || 'all';

        filterChips.forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        let visibleCount = 0;
        propertyCards.forEach((card) => {
          const matches = selected === 'all' || card.dataset.category === selected;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent =
            visibleCount === 1
              ? 'Exibindo 1 imóvel em destaque'
              : `Exibindo ${visibleCount} imóveis em destaque`;
        }
      });
    });
  }

  /* 5. Construtor de mensagem rápida para o WhatsApp oficial da MM Imob */
  const whatsappForm = document.getElementById('whatsappHelperForm');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const topic = document.getElementById('waTopic')?.value?.trim() || 'Olá! Gostaria de falar com a MM Imob.';
      const name = document.getElementById('waName')?.value?.trim() || '';
      const details = document.getElementById('waDetails')?.value?.trim() || '';

      const lines = ['Olá, MM Imob!'];
      if (name) lines.push(`Meu nome é ${name}.`);
      lines.push(topic);
      if (details) lines.push(`Detalhes: ${details}`);

      const waUrl = `https://api.whatsapp.com/send?phone=5511997776923&text=${encodeURIComponent(lines.join(' '))}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
