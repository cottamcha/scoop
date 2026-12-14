import { assess } from '../utils/pricing';
import { enquiry } from '../content/enquiry';
import { features } from '../config/features';
import { messages, postcode, invalid } from '../utils/postcode';
import { available, frequencies, gardens } from '../config/services';
import { track } from '../integrations/analytics';
import { submit, connected, requestKey } from '../integrations/enquiries';
const form = document.querySelector<HTMLFormElement>('#quote')!;
const stages = [...form.querySelectorAll<HTMLElement>('.stage')];
const next = form.querySelector<HTMLButtonElement>('#next')!,
  back = form.querySelector<HTMLButtonElement>('#back')!;
const status = form.querySelector<HTMLElement>('#coverage')!,
  error = form.querySelector<HTMLElement>('#error')!;
const value = (name: string) => String(new FormData(form).get(name) || '').trim();
const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
const fields = ['dogs', 'service', 'garden', 'bin'];
const query = new URLSearchParams(location.search);
let step = 0,
  busy = false,
  editing = false,
  started = false,
  checked = '',
  key = requestKey();
function mood(name: string) {
  document
    .querySelectorAll<HTMLElement>('[data-mood]')
    .forEach((el) => (el.hidden = el.dataset.mood !== name));
}
function save() {
  try {
    sessionStorage.setItem(
      'scoop-draft',
      JSON.stringify(Object.fromEntries(fields.map((k) => [k, value(k)]))),
    );
  } catch {}
}
function restore() {
  let saved: Record<string, string> = {};
  try {
    saved = JSON.parse(sessionStorage.getItem('scoop-draft') || '{}');
    input('postcode').value = sessionStorage.getItem('scoop-area') || '';
    sessionStorage.removeItem('scoop-area');
  } catch {}
  for (const name of fields) {
    const choice = query.get(name) || saved?.[name];
    if (name === 'dogs') {
      if (choice && /^\d{1,2}$/.test(choice) && Number(choice) > 0) input(name).value = choice;
    } else {
      const radio = [...form.querySelectorAll<HTMLInputElement>('input[type=radio]')].find(
        (r) => r.name === name && r.value === choice,
      );
      if (radio) radio.checked = true;
    }
  }
  for (const key of ['load', 'layout']) {
    const select = form.elements.namedItem(key) as HTMLSelectElement;
    if ([...select.options].some((o) => o.value === query.get(key))) select.value = query.get(key)!;
  }
  const note = document.querySelector<HTMLElement>('#reset-note')!;
  const syncLoad = () => {
    note.hidden = value('load') !== 'heavy';
  };
  syncLoad();
  input('load').addEventListener('change', syncLoad);
  if (query.has('multi') && available.some((s) => s.id === 'multi'))
    input('dogs').value = String(Math.max(2, +input('dogs').value));
  input('dogs').dispatchEvent(new Event('input'));
  save();
}
function summary() {
  const items = [
    ['Postcode', value('postcode'), checked],
    ['Dogs', value('dogs'), value('names')],
    [
      'Garden',
      gardens.find((g) => g.id === value('garden'))?.name,
      'Access via ' + value('access'),
      'Suitable bin · ' + value('bin'),
      ...['load', 'layout'].map(
        (k) =>
          (k === 'load' ? 'Build-up · ' : 'Layout · ') +
          (form.elements.namedItem(k) as HTMLSelectElement).selectedOptions[0].text,
      ),
      value('condition'),
    ],
    [
      'Service',
      frequencies.find((s) => s.id === value('service'))?.name || 'Not sure yet',
      assess({
        dogs: +value('dogs'),
        service: value('service'),
        garden: value('garden'),
        load: value('load'),
        layout: value('layout'),
      }).message,
    ],
    [
      'Contact',
      value('customer'),
      value('email'),
      value('tel'),
      'Reply by ' + value('preferred'),
      value('extra'),
    ],
  ];
  const review = form.querySelector('#review')!;
  review.replaceChildren();
  items.forEach(([title, ...lines], i) => {
    const section = document.createElement('section'),
      edit = document.createElement('button'),
      heading = document.createElement('strong');
    edit.type = 'button';
    edit.innerText = 'Edit';
    edit.setAttribute('aria-label', 'Edit ' + title);
    edit.onclick = () => {
      if (!busy) {
        editing = true;
        show(i);
      }
    };
    heading.innerText = title!;
    section.append(edit, heading, '\n' + lines.filter(Boolean).join('\n'));
    review.append(section);
  });
}
function show(index: number, focus = true) {
  step = index;
  const final = step >= 5;
  const progress = form.querySelector('progress')!;
  progress.value = Math.min(6, index + 1);
  progress.hidden = index === 6;
  form.querySelector('#progress')!.textContent =
    index === 6 ? 'Future coverage' : 'Step ' + (index + 1) + ' of 6';
  stages.forEach((s, i) => (s.hidden = i !== index));
  back.hidden = index === 0 && !editing;
  back.textContent = editing ? 'Previous step' : 'Back';
  if (editing && index === 0) back.hidden = true;
  next.disabled = final && !connected;
  next.querySelector('span')!.textContent = final
    ? index === 6
      ? 'Register interest'
      : 'Request quote'
    : editing
      ? 'Update review'
      : index === 4
        ? 'Review answers'
        : 'Continue';
  form.querySelector<HTMLElement>('#offline')!.hidden = !next.disabled;
  status.textContent = [1, 6].includes(index) ? checked : '';
  error.textContent = '';
  if (index === 5) summary();
  mood(
    index === 1 && +value('dogs') > 1
      ? 'satisfied'
      : index === 2
        ? 'confused'
        : index === 5
          ? 'satisfied'
          : 'happy',
  );
  if (focus) {
    stages[index].querySelector('h2')!.focus({ preventScroll: true });
    if (
      form.getBoundingClientRect().top < 0 ||
      form.getBoundingClientRect().bottom > window.innerHeight
    )
      form.scrollIntoView({ block: 'start' });
  }
}
function validate(index = step) {
  const stage = stages[index];
  for (const el of stage.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input,textarea')) {
    const name = el.name;
    let message = '';
    if (el.type === 'radio' && !value(name))
      message =
        'Choose an option for ' +
        el.closest('fieldset')!.querySelector('legend')!.textContent!.toLowerCase() +
        '.';
    else if (name === 'postcode' && !postcode(el.value)) message = invalid;
    else if (name === 'dogs' && !el.validity.valid) message = 'Enter a whole number from 1 to 99.';
    else if (
      name === 'tel' &&
      (!/^\+?[\d\s()-]+$/.test(el.value.trim()) || !/^\d{7,15}$/.test(el.value.replace(/\D/g, '')))
    )
      message = 'Enter a telephone number including the area code.';
    else if (
      el.type === 'email' &&
      (!el.validity.valid || !/^\S+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()))
    )
      message = 'Enter a valid email address.';
    else if (el.required && !el.value.trim())
      message = name === 'customer' ? 'Enter your full name.' : 'Tell us how to access the garden.';
    if (message) {
      if (index !== step) {
        editing = true;
        show(index);
      }
      const field = el.closest('fieldset') || el.closest('.counter') || el.closest('label') || el;
      field.after(error);
      error.textContent = message;
      el.setAttribute('aria-invalid', 'true');
      el.setAttribute('aria-describedby', 'error');
      el.focus();
      mood('confused');
      return false;
    }
  }
  return true;
}
form.oninput = (e) => {
  error.textContent = '';
  form.querySelectorAll('[aria-invalid]').forEach((el) => {
    el.removeAttribute('aria-invalid');
    el.removeAttribute('aria-describedby');
  });
  const name = (e.target as HTMLInputElement).name;
  if (name === 'dogs') mood(+value('dogs') > 1 ? 'satisfied' : 'happy');
  if (name === 'service') track('service_selected');
  key = requestKey();
  save();
};
back.onclick = () => {
  if (busy) return;
  editing = false;
  show(step === 6 ? 0 : step - 1);
};
form.onsubmit = async (e) => {
  e.preventDefault();
  if (busy || !validate()) return;
  if (step === 0) {
    const area = postcode(value('postcode'))!;
    input('postcode').value = area.value;
    if (!started) {
      track('quote_started');
      started = true;
    }
    checked = features.coverage ? messages[area.status] : '';
    if (features.coverage) track('postcode_checked');
    if (features.coverage && area.status === 'outside') {
      editing = false;
      show(6);
      return;
    }
  }
  if (step < 5) {
    const dest = editing ? 5 : step + 1;
    editing = false;
    show(dest);
    return;
  }
  if (!connected) return;
  const interest = step === 6;
  if (!interest) {
    for (let index = 0; index < 5; index++) {
      if (!validate(index)) return;
    }
  }
  form.querySelector('.actions')!.before(error);
  const data = new FormData(form);
  if (interest) {
    for (const k of [...data.keys()])
      if (!['postcode', 'interest', 'website'].includes(k)) data.delete(k);
  } else data.delete('interest');
  const label = next.querySelector('span')!,
    original = label.textContent;
  busy = next.disabled = back.disabled = true;
  label.textContent = 'Sending…';
  form.setAttribute('aria-busy', 'true');
  form.querySelectorAll<HTMLButtonElement>('#review button').forEach((b) => (b.disabled = true));
  const email = input('interest');
  email.readOnly = true;
  error.textContent = '';
  try {
    await submit(data, key, interest ? 'interest' : 'quote');
    if (!interest) track('quote_submitted');
    form.hidden = true;
    document.querySelector<HTMLElement>('#reset-note')!.hidden = true;
    form.reset();
    mood('satisfied');
    const done = document.querySelector<HTMLElement>('#received')!;
    if (interest) done.querySelector('p')!.textContent = enquiry.interestThanks;
    done.hidden = false;
    done.focus();
    try {
      sessionStorage.removeItem('scoop-draft');
    } catch {}
  } catch {
    error.textContent = 'We couldn’t confirm receipt. Your answers are still here. Please try again.';
    busy = next.disabled = back.disabled = false;
    label.textContent = original;
    email.readOnly = false;
    form.querySelectorAll<HTMLButtonElement>('#review button').forEach((b) => (b.disabled = false));
  } finally {
    form.removeAttribute('aria-busy');
  }
};
restore();
const carried = postcode(input('postcode').value);
if (features.coverage && carried && carried.status !== 'outside') {
  checked = carried.value + ' · ' + messages[carried.status];
  started = true;
  track('quote_started');
  show(1, false);
} else show(0, false);
