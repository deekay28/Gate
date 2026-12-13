// Loads the browser data files (www/data/*.js) into a sandbox and returns window.GM.
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
export function loadGM(dir = 'www/data') {
  const ctx = { window: {} };
  ctx.window.window = ctx.window;
  vm.createContext(ctx.window);
  const order = (f) => (f === 'syllabus.js' ? 0 : 1);
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.js')).sort((a, b) => order(a) - order(b) || a.localeCompare(b)))
    vm.runInContext(readFileSync(`${dir}/${f}`, 'utf8'), ctx.window, { filename: f });
  return ctx.window.GM;
}
