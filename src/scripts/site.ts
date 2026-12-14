import { track } from '../integrations/analytics';
const burger = document.querySelector<HTMLButtonElement>('#burger')!,
  toggle = document.querySelector<HTMLButtonElement>('#toggle')!;
function change(button: HTMLButtonElement, on: boolean) {
  button.setAttribute('aria-expanded', String(on));
  if (button === burger) {
    document.querySelector('#menu')!.classList.toggle('open', on);
    button.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  }
}
function close() {
  change(burger, false);
  change(toggle, false);
}
for (const item of [burger, toggle])
  item.onclick = () => {
    const open = item.getAttribute('aria-expanded') !== 'true';
    change(item, open);
    if (open && item === burger) document.querySelector<HTMLAnchorElement>('#menu a')?.focus();
  };
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const target = [toggle, burger].find((b) => b.getAttribute('aria-expanded') === 'true');
    close();
    target?.focus();
  }
});
for (const event of ['click', 'focusin'])
  document.addEventListener(event, (e) => {
    if (!(e.target instanceof Element)) return;
    if (!e.target.closest('.more')) change(toggle, false);
    if (!e.target.closest('#menu,#burger')) change(burger, false);
  });
matchMedia('(max-width: 850px)').addEventListener('change', close);
document.addEventListener('click', (e) => {
  if (!(e.target instanceof Element)) return;
  if (e.target.closest('[data-contact]')) track('contact_clicked');
  const el = e.target.closest<HTMLElement>('[data-play]');
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ball = el.dataset.play === 'ball';
  (el.querySelector('.ears') || el).animate(
    ball
      ? [
          { transform: 'translateY(0)' },
          { transform: 'translateY(-36%) rotate(90deg)' },
          { transform: 'translateY(0) rotate(180deg)' },
        ]
      : [
          { transform: 'rotate(0)' },
          { transform: 'rotate(-10deg)' },
          { transform: 'rotate(10deg)' },
          { transform: 'rotate(0)' },
        ],
    { duration: 290, easing: 'ease-out' },
  );
});
