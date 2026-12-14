import { round } from '../utils/garden';
const running = new WeakMap<HTMLElement, number>();
export function count(el: HTMLElement, end: number) {
  cancelAnimationFrame(running.get(el) ?? 0);
  const from = Number(el.dataset.current ?? 0),
    start = performance.now();
  function draw(v: number) {
    el.dataset.current = String(v);
    el.textContent = round(v);
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || from === end) {
    draw(end);
    return;
  }
  function frame(now: number) {
    const t = Math.min(1, Math.max(0, (now - start) / 300));
    draw(t === 1 ? end : from + (end - from) * (1 - (1 - t) ** 3));
    if (t < 1) running.set(el, requestAnimationFrame(frame));
  }
  running.set(el, requestAnimationFrame(frame));
}
