export type EventName =
  | 'quote_started'
  | 'postcode_checked'
  | 'service_selected'
  | 'quote_submitted'
  | 'calculator_completed'
  | 'certificate_downloaded'
  | 'contact_clicked';
export function track(name: EventName) {
  window.dispatchEvent(new CustomEvent('scoop:event', { detail: { name } }));
}
