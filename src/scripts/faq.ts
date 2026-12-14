import { matches, terms } from '../utils/faq';
const find = document.querySelector<HTMLInputElement>('#find')!;
const clear = document.querySelector<HTMLButtonElement>('#clear-search')!;
const reset = document.querySelector<HTMLButtonElement>('#reset')!;
const status = document.querySelector('#matches')!;
const empty = document.querySelector<HTMLElement>('#empty')!;
const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-group]')).map((el) => {
  const topic = el.dataset.name;
  const items = Array.from(el.querySelectorAll('details')).map((d) => ({
    d,
    words: terms(
      [
        topic,
        d.querySelector('summary')!.textContent,
        d.querySelector('p')!.textContent,
        d.dataset.words,
      ].join(' '),
    ),
  }));
  return { el, items };
});
let selected = '';
function filter() {
  const query = terms(find.value);
  let count = 0,
    total = 0;
  for (const { el, items } of groups) {
    const active = !selected || el.dataset.group === selected;
    let found = 0;
    for (const { d, words } of items) {
      d.hidden = !matches(words, query);
      if (!d.hidden) found++;
    }
    el.hidden = !active || !found;
    if (active) count += found;
    total += found;
    const button = filters.find((b) => b.dataset.filter === el.dataset.group)!;
    button.querySelector('span')!.textContent = String(found);
  }
  filters[0].querySelector('span')!.textContent = String(total);
  for (const button of filters)
    button.setAttribute('aria-pressed', String(button.dataset.filter === selected));
  clear.hidden = !find.value;
  reset.hidden = !find.value && !selected;
  status.textContent =
    count +
    ' ' +
    (count === 1 ? 'answer' : 'answers') +
    (selected ? ' in ' + groups.find((g) => g.el.dataset.group === selected)!.el.dataset.name : '');
  empty.hidden = count > 0;
}
function removeFragment() {
  if (location.hash && document.querySelector('.questions details:target'))
    history.replaceState(null, '', location.pathname);
}
function resetAll() {
  selected = '';
  find.value = '';
  removeFragment();
  filter();
  find.focus();
}
find.oninput = () => {
  removeFragment();
  filter();
};
clear.onclick = () => {
  removeFragment();
  find.value = '';
  filter();
  find.focus();
};
find.onkeydown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    document
      .querySelector<HTMLElement>(
        '[data-group]:not([hidden]) details:not([hidden]) summary, #empty:not([hidden]) button',
      )
      ?.focus();
  }
  if (e.key === 'Escape' && find.value) {
    e.preventDefault();
    clear.click();
  }
};
reset.onclick = resetAll;
document.querySelector<HTMLButtonElement>('#try-again')!.onclick = resetAll;
for (const button of filters)
  button.onclick = () => {
    selected = button.dataset.filter!;
    removeFragment();
    filter();
    const results = document.querySelector('#answers')!;
    if (results.getBoundingClientRect().top < 0) results.scrollIntoView({ block: 'start' });
  };
function jump() {
  const target = document.getElementById(location.hash.slice(1));
  if (!(target instanceof HTMLDetailsElement) || !target.closest('.questions')) return;
  if (target.hidden || target.closest('[data-group]')?.hasAttribute('hidden')) {
    selected = '';
    find.value = '';
    filter();
  }
  target.open = true;
  target.querySelector('summary')!.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}
window.addEventListener('hashchange', jump);
for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-jump]')) {
  a.onclick = () => {
    if (location.hash === a.hash) jump();
  };
}
document.querySelectorAll<HTMLElement>('[data-enhance]').forEach((el) => (el.hidden = false));
filter();
jump();
