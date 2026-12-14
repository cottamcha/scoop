import { contactConnected, submit, requestKey } from '../integrations/enquiries';
import { contact, types, limits } from '../content/contact';
import { postcode, invalid } from '../utils/postcode';

const form = document.querySelector<HTMLFormElement>('#message-slip')!;
const fields = form.querySelector('fieldset')!;
const kind = form.querySelector<HTMLSelectElement>('#kind')!;
const button = form.querySelector('button')!;
const feedback = form.querySelector<HTMLElement>('.notice')!;
const status = form.querySelector<HTMLElement>('#sending')!;
const delivered = document.querySelector<HTMLElement>('#delivered')!;
const query = form.querySelector('textarea')!;
type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
const controls = Array.from(fields.querySelectorAll<Control>('select, input:not([hidden]), textarea'));
let lastPayload = '',
  key = '',
  busy = false;

function errorFor(field: Control) {
  const value = field.value.trim();
  if ('maxLength' in field && field.maxLength > 0 && field.value.length > field.maxLength)
    return contact.invalid.limit;
  switch (field.name) {
    case 'customer':
      return value ? '' : contact.invalid.customer;
    case 'type':
      return types.some((t) => t.id === value) ? '' : contact.invalid.type;
    case 'email':
      return field.validity.valid && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
        ? ''
        : contact.invalid.email;
    case 'message':
      return value ? '' : contact.invalid.message;
    case 'postcode':
      return value && !postcode(value) ? invalid : '';
    default:
      return '';
  }
}
function validate(field: Control) {
  const error = field.disabled ? '' : errorFor(field);
  form.querySelector('#' + field.name + '-error')!.textContent = error;
  if (error) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !error;
}
function changeType() {
  const current = types.find((t) => t.id === kind.value);
  form
    .querySelectorAll<HTMLElement>('[data-tip]')
    .forEach((el) => (el.hidden = el.dataset.tip !== kind.value));
  form.querySelectorAll<HTMLElement>('[data-extra]').forEach((el) => {
    const input = el.querySelector('input')!;
    input.disabled = el.hidden = el.dataset.extra !== current?.extra;
    if (input.disabled) validate(input);
  });
  status.textContent = '';
  feedback.hidden = true;
}
function fromLink() {
  const choice = location.hash.slice(1);
  if (!busy && types.some((t) => t.id === choice)) {
    kind.value = choice;
    changeType();
  }
}
function count() {
  form.querySelector('#remaining')!.textContent = query.value.length + ' / ' + limits.message;
}
function lock(on: boolean) {
  busy = on;
  fields.disabled = button.disabled = on;
  fields.setAttribute('aria-busy', String(on));
}
kind.onchange = changeType;
window.addEventListener('hashchange', fromLink);
for (const field of controls) {
  field.onblur = () => validate(field);
  field.oninput = () => {
    if (field.hasAttribute('aria-invalid')) validate(field);
    count();
    feedback.hidden = true;
    status.textContent = '';
  };
}
form.onsubmit = async (e) => {
  e.preventDefault();
  if (busy || form.hidden) return;
  feedback.hidden = true;
  status.textContent = '';
  const failed = controls.filter((c) => !validate(c));
  if (failed.length) {
    failed[0].focus();
    return;
  }
  if (!contactConnected) {
    status.textContent = contact.checked;
    return;
  }
  const data = new FormData(form);
  for (const [name, value] of data) if (typeof value === 'string') data.set(name, value.trim());
  if (data.has('postcode')) data.set('postcode', postcode(String(data.get('postcode')))?.value || '');
  const payload = JSON.stringify(Object.fromEntries(data));
  if (payload !== lastPayload) {
    lastPayload = payload;
    key = requestKey();
  }
  lock(true);
  status.textContent = contact.busy;
  try {
    await submit(data, key, 'contact');
    form.reset();
    lastPayload = '';
    key = '';
    form.hidden = true;
    delivered.hidden = false;
    delivered.focus();
  } catch {
    lock(false);
    status.textContent = '';
    feedback.hidden = false;
    feedback.querySelector('[role=alert]')!.textContent = contact.error;
    button.focus();
  }
};
lock(false);
changeType();
fromLink();
count();
