/* A separate project renderer; the existing OS owns icons and window lifecycle. */
(() => {
  const ru = () => localStorage.getItem('bymanjuria-lang') === 'ru';
  const tr = (en, russian) => ru() ? russian : en;
  content.cleaning = {
    get title() { return 'neatmi'; },
    type: 'cleaning'
  };

  const originalRenderBody = renderBody;
  renderBody = async function(data) {
    if (data.type !== 'cleaning') return originalRenderBody(data);
    return `<div class="v23-scroll cleaning-scroll"><div class="v23-content">
      <article class="v23-case cleaning-case">
        <header class="v23-case-head">
          <img class="v23-project-icon" src="assets/desktop/cleaning.png" alt="">
          <div><h1>NEATMI</h1>
            <div class="v23-meta">${tr('INDEPENDENT DEMO PROJECT', 'САМОСТОЯТЕЛЬНЫЙ ДЕМО-ПРОЕКТ')}</div>
          </div>
        </header>
        <div class="cleaning-status" role="status"><span aria-hidden="true"></span>${tr('Independent concept', 'Самостоятельный концепт')}</div>
        <div class="v23-copy"><p>${tr(
          'An independent demonstrational website concept for a cleaning service. It maps the booking flow from service type and rooms to an estimate and extras. The rates and request flow are not live.',
          'Самостоятельный демонстрационный концепт сайта клинингового сервиса: путь от типа уборки и комнат к расчёту и дополнениям. Тарифы условные, заявки не подключены.'
        )}</p></div>
        <div class="v23-section-title">${tr('WEBSITE PREVIEW', 'ПРЕВЬЮ САЙТА')}</div>
        <figure class="cleaning-preview">
          <video data-no-audio src="assets/projects/cleaning/website-preview.mp4" poster="assets/projects/cleaning/poster.jpg" controls muted loop playsinline preload="metadata" aria-label="${tr('Cleaning company website preview', 'Превью сайта клининговой компании')}"></video>
        </figure>
        <p class="cleaning-caption">${tr('Demonstration concept — not a client launch.', 'Демонстрационный концепт — не клиентский запуск.')}</p>
      </article>
    </div></div>`;
  };

  const originalGetWindowSize = getWindowSize;
  getWindowSize = function(key, data) {
    return data.type === 'cleaning' ? {width:760, height:650} : originalGetWindowSize(key, data);
  };

  function updateFolderLabel() {
    const folder = document.querySelector('.desktop-icon[data-open="cleaning"]');
    const label = folder?.querySelector(':scope > span:last-child');
    if (label) label.textContent = 'neatmi';
    folder?.setAttribute('aria-label', tr('Open cleaning company website project', 'Открыть проект сайта клининговой компании'));
  }
  updateFolderLabel();
  document.getElementById('langToggle')?.addEventListener('click', updateFolderLabel);
})();

/* Web portfolio — confirmed work only. Kept separate from the existing project
   renderer so the desktop concept and legacy case windows stay untouched. */
(() => {
  const ru = () => localStorage.getItem('bymanjuria-lang') === 'ru';
  const tr = (en, russian) => ru() ? russian : en;
  const cases = [
    {
      id: 'memorium',
      label: 'Мемориум',
      eyebrow: ['COMMERCIAL WEBSITE', 'КОММЕРЧЕСКИЙ САЙТ'],
      title: ['Memorium — a memorial workshop website', 'Мемориум — сайт мастерской памятников'],
      summary: [
        'I wrote the copy, designed the interface and built the front end, including the monument configurator and enquiry form.',
        'Я написал тексты, спроектировал интерфейс и сверстал сайт, включая конфигуратор памятников и форму заявки.'
      ],
      focus: [
        ['Trust-building structure', 'Monument configurator', 'Lead form and mobile screens'],
        ['Структура доверия', 'Конфигуратор памятника', 'Заявка и мобильные экраны']
      ],
      accent: 'stone'
    },
    {
      id: 'neatmi',
      label: 'NEATMI',
      eyebrow: ['INDEPENDENT DEMO PROJECT', 'САМОСТОЯТЕЛЬНЫЙ ДЕМО-ПРОЕКТ'],
      title: ['NEATMI — cleaning service website concept', 'NEATMI — концепт сайта клинингового сервиса'],
      summary: [
        'I designed a booking flow with room selection, add-ons and a price estimate using sample rates.',
        'Я спроектировал заказ уборки с выбором комнат, допуслугами и расчётом по примерным тарифам.'
      ],
      focus: [
        ['Service selection', 'Room-plan interaction', 'Estimate and add-ons'],
        ['Выбор услуги', 'Взаимодействие с планировкой', 'Расчёт и дополнения']
      ],
      accent: 'clean'
    },
    {
      id: 'late-light',
      label: 'LATE LIGHT / LINE',
      eyebrow: ['INDEPENDENT PROTOTYPE', 'САМОСТОЯТЕЛЬНЫЙ ПРОТОТИП'],
      title: ['LATE LIGHT / LINE — interior objects showcase', 'LATE LIGHT / LINE — витрина интерьерных объектов'],
      summary: [
        'I designed a catalogue of interior objects and used Smart Animate to prototype how each card expands.',
        'Я сделал каталог интерьерных объектов и собрал в Smart Animate переходы к развёрнутым карточкам.'
      ],
      focus: [
        ['Editorial product cards', 'Hover states', 'Interactive prototype'],
        ['Редакционные карточки', 'Hover-состояния', 'Интерактивный прототип']
      ],
      accent: 'line'
    },
    {
      id: 'milk',
      label: 'MILK',
      eyebrow: ['INDEPENDENT WEBSITE STUDY', 'САМОСТОЯТЕЛЬНАЯ ВЕБ-РАБОТА'],
      title: ['Milk — beverage product cards and states', 'Milk — карточки напитков и состояния'],
      summary: [
        'I designed beverage cards and prototyped switching between flavours.',
        'Я сделал карточки напитков и прототип переключения между вкусами.'
      ],
      focus: [
        ['Product hierarchy', 'Flavour states', 'Card interactions'],
        ['Иерархия продукта', 'Состояния вкусов', 'Взаимодействия карточек']
      ],
      accent: 'milk'
    },
    {
      id: 'dubai-match',
      label: 'DUBAI MATCH',
      eyebrow: ['TEST ASSIGNMENT', 'ТЕСТОВОЕ ЗАДАНИЕ'],
      title: ['Dubai Match — travel social concepts', 'Dubai Match — travel-концепты для соцсетей'],
      summary: [
        'I designed Stories in Russian and English and a travel carousel.',
        'Я сделал сторис на русском и английском и карусель о путешествиях.'
      ],
      focus: [
        ['RU / EN adaptation', 'Stories concepts', 'Carousel structure'],
        ['Адаптация RU / EN', 'Концепты Stories', 'Структура карусели']
      ],
      accent: 'sun'
    }
  ];

  content.web = { get title() { return tr('WEB PROJECTS', 'ВЕБ-ПРОЕКТЫ'); }, type: 'web' };

  function renderAttachment(item) {
    if (item.id !== 'memorium' && item.id !== 'neatmi') return '';
    const cover = `assets/projects/web-cases/${item.id}.jpg`;
    const alt = tr(`${item.title[0]} case cover`, `Обложка кейса «${item.label}»`);
    return `<div class="web-case-attachments">
      <a href="${cover}" target="_blank" rel="noopener"><img src="${cover}" loading="lazy" decoding="async" alt="${esc(alt)}" style="display:block;width:100%;height:auto;border-radius:8px"></a>
      ${item.id === 'neatmi' ? `<a class="cta secondary web-case-link" href="assets/projects/cleaning/website-preview.mp4" target="_blank" rel="noopener">${tr('WATCH SCREEN RECORDING ↗', 'СМОТРЕТЬ ЗАПИСЬ ЭКРАНА ↗')}</a>` : ''}
    </div>`;
  }

  function caseUrl(id) { return `#web/${id}`; }

  function renderWebProjects() {
    const language = ru() ? 1 : 0;
    return `<div class="v23-scroll web-projects-scroll"><div class="v23-content web-projects-content">
      <header class="web-projects-intro">
        <div class="v23-eyebrow">${tr('WEB DESIGN · FIGMA · FRONT-END', 'ВЕБ-ДИЗАЙН · FIGMA · ВЁРСТКА')}</div>
        <h1>${tr('WEB PROJECTS', 'ВЕБ-ПРОЕКТЫ')}</h1>
      </header>
      ${cases.map(item => {
        const attachment = renderAttachment(item);
        return `<article class="web-case" id="web-${item.id}"${attachment ? '' : ' style="grid-template-columns:1fr"'}>
        ${attachment}
        <div class="web-case-copy">
          <div class="v23-eyebrow">${esc(item.eyebrow[language])}</div>
          <h2>${esc(item.title[language])}</h2>
          <p>${esc(item.summary[language])}</p>
          <a class="cta secondary web-case-link" href="${caseUrl(item.id)}">${tr('DIRECT CASE LINK ↗', 'ПРЯМАЯ ССЫЛКА НА КЕЙС ↗')}</a>
        </div>
      </article>`;
      }).join('')}
    </div></div>`;
  }

  const originalRenderBody = renderBody;
  renderBody = async function(data) {
    if (data.type === 'web') return renderWebProjects();
    return originalRenderBody(data);
  };

  const originalGetWindowSize = getWindowSize;
  getWindowSize = function(key, data) {
    return data.type === 'web' ? { width: 1080, height: 720 } : originalGetWindowSize(key, data);
  };

  function addWebFolder() {
    if (document.querySelector('.desktop-icon[data-open="web"]')) return;
    const folder = document.createElement('button');
    folder.className = 'desktop-icon web-folder-icon';
    folder.dataset.open = 'web';
    folder.dataset.position = '42,19';
    folder.style.setProperty('--x', '42%');
    folder.style.setProperty('--y', '19%');
    folder.setAttribute('aria-label', tr('Open web projects', 'Открыть веб-проекты'));
    folder.innerHTML = `<span class="desktop-thumb has-image"><img class="desktop-folder-image" src="assets/ui-optimized/stickers/browser-original.png" alt=""></span><span>${tr('WEB PROJECTS', 'ВЕБ-ПРОЕКТЫ')}</span>`;
    document.getElementById('desktopIcons')?.appendChild(folder);
    // Reuse the existing click and drag conventions by cloning the event setup
    // from an established launcher through a harmless synthetic click route.
    folder.addEventListener('click', () => openWindow('web', folder));
  }

  function openCaseFromHash() {
    const match = location.hash.match(/^#web\/([a-z-]+)$/);
    if (!match || !cases.some(item => item.id === match[1])) return;
    const win = [...windows.children].find(item => item.dataset.key === 'web') || openWindow('web', document.querySelector('.desktop-icon[data-open="web"]'));
    const targetId = `web-${match[1]}`;
    const moveToCase = () => {
      const target = win?.querySelector(`#${CSS.escape(targetId)}`);
      if (target) target.scrollIntoView({ block: 'start' });
      else window.setTimeout(moveToCase, 40);
    };
    moveToCase();
  }

  addWebFolder();
  window.addEventListener('hashchange', openCaseFromHash);
  window.addEventListener('load', openCaseFromHash, { once: true });
  document.getElementById('langToggle')?.addEventListener('click', () => {
    const label = document.querySelector('.desktop-icon[data-open="web"] > span:last-child');
    if (label) label.textContent = tr('WEB PROJECTS', 'ВЕБ-ПРОЕКТЫ');
    document.querySelector('.desktop-icon[data-open="web"]')?.setAttribute('aria-label', tr('Open web projects', 'Открыть веб-проекты'));
  });
})();
