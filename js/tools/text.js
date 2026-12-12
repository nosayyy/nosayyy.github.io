import { register } from '../registry.js';
import { $, $$ } from '../utils.js';

register({
  id: 'text',
  icon: '📝',
  title: 'Текст',
  desc: 'Регистр, статистика, сортировка, дедуп',
  render(el) {
    el.innerHTML = `
      <h2>Работа с текстом</h2>
      <p>Преобразование регистра, подсчёт символов, удаление дублей и сортировка строк.</p>
      <textarea id="txt" class="big" placeholder="Вставьте текст..."></textarea>
      <span class="label">Регистр</span>
      <div class="row">
        <button data-op="upper">ВЕРХНИЙ</button>
        <button data-op="lower">нижний</button>
        <button data-op="title">Title Case</button>
        <button data-op="sentence">Sentence case</button>
        <button data-op="camel">camelCase</button>
        <button data-op="snake">snake_case</button>
        <button data-op="kebab">kebab-case</button>
      </div>
      <span class="label">Строки</span>
      <div class="row">
        <button data-op="dedupe">Убрать дубли</button>
        <button data-op="sort-asc">A → Z</button>
        <button data-op="sort-desc">Z → A</button>
        <button data-op="sort-len">По длине</button>
        <button data-op="reverse">Реверс</button>
        <button data-op="trim">Trim</button>
      </div>
      <div id="stats" class="stats"></div>
    `;
    const ta = $('#txt', el);
    const stats = $('#stats', el);
    function updateStats() {
      const v = ta.value;
      stats.innerHTML = `
        <span>Символов: <b>${v.length}</b></span>
        <span>Без пробелов: <b>${v.replace(/\s/g,'').length}</b></span>
        <span>Слов: <b>${v.trim() ? v.trim().split(/\s+/).length : 0}</b></span>
        <span>Строк: <b>${v ? v.split('\n').length : 0}</b></span>
        <span>Предложений: <b>${(v.match(/[.!?…]+/g)||[]).length}</b></span>
      `;
    }
    ta.addEventListener('input', updateStats);
    updateStats();

    $$('button[data-op]', el).forEach(btn => {
      btn.addEventListener('click', () => {
        const v = ta.value;
        const parts = v.trim().split(/[\s_\-]+/).filter(Boolean);
        const ops = {
          upper: () => v.toUpperCase(),
          lower: () => v.toLowerCase(),
          title: () => v.replace(/\S+/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase()),
          sentence: () => v.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase()),
          camel: () => parts.map((p,i) => i ? p[0].toUpperCase()+p.slice(1).toLowerCase() : p.toLowerCase()).join(''),
          snake: () => parts.map(p => p.toLowerCase()).join('_'),
          kebab: () => parts.map(p => p.toLowerCase()).join('-'),
          dedupe: () => { const s = new Set(); return v.split('\n').filter(l => !s.has(l) && s.add(l)).join('\n'); },
          'sort-asc': () => v.split('\n').sort((a,b)=>a.localeCompare(b)).join('\n'),
          'sort-desc': () => v.split('\n').sort((a,b)=>b.localeCompare(a)).join('\n'),
          'sort-len': () => v.split('\n').sort((a,b)=>a.length-b.length).join('\n'),
          reverse: () => v.split('\n').reverse().join('\n'),
          trim: () => v.split('\n').map(l=>l.trim()).join('\n'),
        };
        const fn = ops[btn.dataset.op];
        if (fn) { ta.value = fn(); updateStats(); }
      });
    });
  }
});
