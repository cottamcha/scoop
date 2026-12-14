import { assumptions as a, quiz, awards, sizes, type Period } from '../config/calculator';
import { gardenEstimate, periodOf, round } from '../utils/garden';
import { track } from '../integrations/analytics';
import { sticker } from '../assets/stickers';
import { count } from './counter';

const get = (id: string) => document.getElementById(id)!;
const form = document.querySelector<HTMLFormElement>('#calculator');
if (form) start(form);
function start(form: HTMLFormElement) {
  const steps = [...form.querySelectorAll<HTMLElement>('.stage')],
    cast = [...document.querySelectorAll<HTMLElement>('.cast>div')];
  const field = (key: string) => form.elements.namedItem(key) as HTMLInputElement;
  const carry = get('carry') as HTMLAnchorElement,
    link = get('download') as HTMLAnchorElement,
    share = get('share');
  const query = new URLSearchParams(location.search);
  if (/^[1-9]\d?$/.test(query.get('dogs') || '')) field('dogs').value = query.get('dogs')!;
  if (sizes.some((s) => s === query.get('size'))) field('size').value = query.get('size')!;
  let index = 0,
    period = periodOf(query.get('period') || ''),
    version = 0,
    url = '';
  function defaults() {
    const size = sizes.find((s) => s === field('size').value) ?? 'medium';
    field('grams').placeholder = String(a.grams[size]);
    carry.href = '/get-a-quote' + (field('dogs').validity.valid ? '?dogs=' + field('dogs').value : '');
    if (index === 1) cast[1].style.transform = 'scale(' + (0.78 + sizes.indexOf(size) * 0.15) + ')';
  }
  form.addEventListener('input', defaults);
  defaults();
  field('dogs').dispatchEvent(new Event('input'));
  function step(i: number, focus = true) {
    index = i;
    steps.forEach((el, j) => {
      el.hidden = i !== j;
      cast[j].hidden = el.hidden;
    });
    get('step').textContent = 'Question ' + (i + 1) + ' of ' + steps.length;
    form.querySelector('progress')!.value = i + 1;
    get('prev').hidden = !i;
    get('advance').textContent = i === steps.length - 1 ? 'See report' : 'Next';
    defaults();
    if (focus) {
      steps[i].querySelector('h2')!.focus({ preventScroll: true });
      form.scrollIntoView({ block: 'nearest' });
    }
  }
  step(0, false);
  get('prev').onclick = () => step(index - 1);
  get('revise').onclick = () => {
    version++;
    if (url) URL.revokeObjectURL(url);
    get('report').hidden = true;
    get('assessment').hidden = false;
    step(0);
  };
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-period]')];
  form.onsubmit = async (e) => {
    e.preventDefault();
    for (const input of steps[index].querySelectorAll('input')) if (!input.reportValidity()) return;
    if (index < steps.length - 1) {
      step(index + 1);
      return;
    }
    const name = field('pet').value.trim() || (+field('dogs').value === 1 ? 'Your dog' : 'The pack');
    const result = gardenEstimate({
      dogs: +field('dogs').value,
      trips: +field('trips').value,
      grams: +field('grams').value || +field('grams').placeholder,
      seconds: +field('seconds').value || a.seconds,
      share: +field('share').value,
      interval: +field('interval').value,
      backlog: field('backlog').value === '' ? null : +field('backlog').value,
    });
    const { year, between, backlog, frequency, award } = result;
    function display(p: Period) {
      period = p;
      tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.period === p)));
      const data = result[p];
      count(get('kg'), data.kg);
      get('kg').parentElement!.style.fontSize = data.kg >= 100000 ? 'clamp(32px,6.4vw,94px)' : '';
      get('description').textContent =
        'About ' +
        round(data.kg) +
        ' kg in the garden per ' +
        p +
        ' (roughly ' +
        round(data.low) +
        ' to ' +
        round(data.high) +
        ' kg).';
      get('deposits').textContent = round(data.deposits);
      get('minutes').textContent =
        data.minutes < 60 ? round(data.minutes) + ' min' : round(data.hours) + ' hours';
      get('comparison').textContent =
        data.kg >= a.bagKg
          ? 'That’s about as heavy as ' +
            round(data.kg / a.bagKg) +
            ' bags of dog food at ' +
            a.bagKg +
            ' kg each.'
          : 'That’s ' + round(data.kg * 1000) + ' grams on the lawn.';
    }
    tabs.forEach((b) => (b.onclick = () => display(periodOf(b.dataset.period!))));
    get('cycle').textContent =
      (between
        ? 'Around ' +
          round(between.deposits) +
          ' poos (' +
          round(between.kg) +
          ' kg) in a typical gap. '
        : 'With no routine, the amount between cleans varies. ') +
      'Across all locations, that’s about ' +
      round(result.total.year) +
      ' poos a year, with ' +
      round(year.deposits) +
      ' in the garden.';
    get('existing').textContent = backlog
      ? 'About ' +
        round(backlog.deposits) +
        ' poos, weighing ' +
        round(backlog.kg) +
        ' kg. This is a separate estimate of what needs clearing now.'
      : 'Unknown. We haven’t assumed the lawn is clear.';
    const available = carry.dataset.services?.split(',').includes(frequency);
    get('suggestion').textContent =
      (result.reset ? quiz.reset + ' ' : '') +
      (available || frequency === 'none' ? quiz[frequency] : quiz.alternative);
    if (available) carry.href += '&service=' + frequency;
    if (result.reset) carry.href += '&load=heavy';
    get('busy').textContent = name + '’s garden report';
    get('assessment').hidden = true;
    get('report').hidden = false;
    link.hidden = share.hidden = true;
    get('notice').textContent = '';
    display(period);
    get('busy').focus({ preventScroll: true });
    get('report').scrollIntoView();
    track('calculator_completed');
    const token = ++version;
    try {
      const blob = await certificate(name, year, award);
      if (token !== version) return;
      url = URL.createObjectURL(blob);
      link.href = url;
      link.hidden = false;
      if (typeof File === 'function' && navigator.canShare) {
        const payload = {
          title: award.title.join(' '),
          files: [new File([blob], link.download, { type: blob.type })],
        };
        if (navigator.canShare(payload)) {
          share.hidden = false;
          share.onclick = async () => {
            try {
              await navigator.share(payload);
            } catch (err) {
              if ((err as Error).name !== 'AbortError')
                get('notice').textContent = 'Sharing unavailable. Download the PNG instead.';
            }
          };
        }
      }
    } catch {
      if (token === version)
        get('notice').textContent =
          'Couldn’t prepare the file. Please try again or take a screenshot of the report.';
    }
  };
  link.onclick = () => track('certificate_downloaded');
}

async function certificate(
  name: string,
  year: ReturnType<typeof gardenEstimate>['year'],
  award: (typeof awards)[number],
) {
  const canvas = document.querySelector('canvas')!,
    ctx = canvas.getContext('2d')!;
  const img = new Image();
  img.src =
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      sticker(award.art).replace('width="120" height="120"', 'width="900" height="900"'),
    );
  await Promise.all([img.decode(), document.fonts.ready]);
  const css = getComputedStyle(document.documentElement),
    c = (key: string) => css.getPropertyValue('--' + key).trim();
  function rect(col: string, x: number, y: number, w: number, h: number) {
    ctx.fillStyle = c(col);
    ctx.fillRect(x, y, w, h);
  }
  function line(str: string, y: number, size: number, col = 'ink', x = 500, w = 880) {
    ctx.fillStyle = c(col);
    ctx.font = '800 ' + size + 'px ' + c('display');
    ctx.textAlign = 'center';
    ctx.fillText(str, x, y, w);
  }
  const rank = awards.indexOf(award) + 1;
  rect('ink', 0, 0, 1000, 1320);
  rect('cream', 15, 15, 970, 1290);
  rect('ink', 38, 38, 924, 1244);
  rect(award.colour, 50, 50, 900, 1220);
  rect('ink', 39, 39, 922, 106);
  line(canvas.dataset.brand!, 115, 86, 'cream', 199, 280);
  line('GARDEN SERIES   /   0' + rank, 110, 42, award.colour, 670, 490);
  ctx.save();
  ctx.translate(500, 655);
  ctx.scale(1, 0.79);
  ctx.rotate(-0.14 * rank);
  ctx.beginPath();
  const points = [9, 14, 24, 11, 19][(rank - 1) % 5],
    inner = rank % 2 ? 245 : 294;
  for (let i = 0; i < 2 * points; i++) {
    const r = i % 2 ? inner : 350;
    ctx.lineTo(Math.cos((i * Math.PI) / points) * r, Math.sin((i * Math.PI) / points) * r);
  }
  ctx.closePath();
  ctx.fillStyle = c('cream');
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = c('ink');
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.translate(500, 236);
  ctx.rotate(-0.045);
  line(award.title[0].toUpperCase(), 0, 99, 'ink', 0);
  line(award.title[1].toUpperCase(), 115, 136, 'ink', 0);
  ctx.restore();
  ctx.save();
  ctx.translate(500, 654);
  ctx.rotate(rank % 2 ? -0.13 : 0.11);
  ctx.drawImage(img, -282, -282, 564, 564);
  ctx.restore();
  rect('ink', 42, 946, 916, 132);
  line(name, 1043, 94, 'cream', 500, 820);
  line(round(year.deposits) + ' POOS', 1170, 68, 'ink', 280, 417);
  line(round(year.kg) + ' KG', 1170, 68, 'ink', 720, 411);
  line('ESTIMATED ANNUAL GARDEN TOTAL', 1240, 38);
  canvas.setAttribute(
    'aria-label',
    name +
      ' · ' +
      award.title.join(' ') +
      ' · ' +
      round(year.deposits) +
      ' garden poos, about ' +
      round(year.kg) +
      ' kg annually',
  );
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject()), 'image/png'),
  );
}
