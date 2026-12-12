const tools = new Map();

export function register(tool) {
  if (!tool || !tool.id || typeof tool.render !== 'function') {
    console.warn('Некорректный инструмент:', tool);
    return;
  }
  if (tools.has(tool.id)) {
    console.warn(`Инструмент "${tool.id}" уже зарегистрирован — перезаписываю`);
  }
  tools.set(tool.id, tool);
}

export function getTools() {
  return [...tools.values()];
}

export function getTool(id) {
  return tools.get(id);
}
