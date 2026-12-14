import { features } from '../config/features';
const endpoint = import.meta.env.PUBLIC_ENQUIRY_PATH || '';
export const connected =
  features.onlineEnquiries && /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/i.test(endpoint);
export const contactConnected = connected && features.contactMessages;
export async function submit(data: FormData, key: string, kind: 'interest' | 'quote' | 'contact') {
  if (!connected || (kind === 'contact' && !contactConnected) || data.get('website'))
    throw new Error('Unavailable');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ kind, answers: Object.fromEntries(data) }),
    signal: AbortSignal.timeout(15000),
    redirect: 'error',
  });
  if (!response.ok) throw new Error('Delivery failed');
  const result = await response.json();
  if (result?.accepted !== true || typeof result.id !== 'string' || !result.id.trim())
    throw new Error('No receipt');
}
export function requestKey() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
}
