import { register } from '../registry.js';
import { $, $$, copy } from '../utils.js';

register({
  id: 'my-tool',           // уникальный id, попадает в URL: #/my-tool
  icon: '🧪',
  title: 'Мой инструмент',
  desc: 'Короткое описание',
  render(el) {
    el.innerHTML = `
      <h2>Мой инструмент</h2>
      <p>Описание.</p>
      <textarea id="in"></textarea>
      <div class="row">
        <button class="primary" id="go">Запустить</button>
      </div>
      <div id="out" class="output"></div>
    `;
    $('#go', el).onclick = () => {
      $('#out', el).textContent = 'Привет: ' + $('#in', el).value;
    };
  }
});
