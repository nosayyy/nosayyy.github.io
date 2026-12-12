import { getTools, getTool } from './registry.js';
import { $, $$ } from './utils.js';

async function bootstrap() {
  // 1) загружаем манифест
  let manifest = [];
  try {
    manifest = await fetch(new URL('./tools.json', import.meta.url).href).then(r => r.json());
  } catch (e) {
    console.error('Не удалось загрузить tools.json:', e);
    $('#main').innerHTML = '<div class="error">Не удалось загрузить манифест инструментов.</div>';
    return;
  }

  // 2) последовательно импортируем модули — порядок = порядок в манифесте
  for (const path of manifest) {
    try {
      await import(new URL(path, import.meta.url).href);
    } catch (e) {
      console.error(`Ошибка загрузки ${path}:`, e);
    }
  }

  // 3) строим UI
  buildNav();
  window.addEventListener('hashchange', route);
  route();
}

function buildNav() {
  const nav = $('#nav');
  nav.innerHTML = '';
  for (const t of getTools()) {
    const a = document.createElement('a');
    a.href = `#/${t.id}`;
    a.dataset.id = t.id;
    a.innerHTML = `<span>${t.icon || '•'}</span><span>${t.title}</span>`;
    nav.appendChild(a);
  }
}

function renderHome(main) {
  const list = getTools();
  if (!list.length) {
    main.innerHTML = '<div class="error">Инструменты не найдены. Проверьте js/tools.json.</div>';
    return;
  }
  main.innerHTML = `
    <h2>Все инструменты</h2>
    <p>Набор утилит для работы с текстом, кодом и данными. Всё работает локально в браузере.</p>
    <div class="grid">
      ${list.map(t => `
        <a class="tile" href="#/${t.id}">
          <div class="icon">${t.icon || '•'}</div>
          <div class="title">${t.title}</div>
          <div class="desc">${t.desc || ''}</div>
        </a>
      `).join('')}
    </div>
  `;
}

function route() {
  const main = $('#main');
  const hash = location.hash.replace(/^#\/?/, '');
  const id = hash.split('?')[0];

  $$('nav a').forEach(a => a.classList.toggle('active', a.dataset.id === id));

  main.innerHTML = '';

  if (!id || !getTool(id)) {
    renderHome(main);
  } else {
    try {
      getTool(id).render(main);
    } catch (e) {
      console.error(e);
      main.innerHTML = `<div class="error">Ошибка инструмента: ${e.message}</div>`;
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

bootstrap();
