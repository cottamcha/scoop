import { binCopy, serviceSummary } from './services';
import { features } from './features';
export const business = {
  name: 'scoop.',
  description:
    'Professional dog poo collection for cleaner, happier gardens. We offer ' +
    serviceSummary +
    '. ' +
    binCopy,
  areaSummary: '',
  email: '',
  telephone: '',
  whatsapp: '',
  hours: '',
  social: [] as { label: string; url: string }[],
  site: import.meta.env.PUBLIC_SITE_URL || '',
};
export const reviews: { author: string; quote: string }[] = [];

export const channels = [
  { label: 'Email', value: business.email.trim(), href: 'mailto:' + business.email.trim() },
  {
    label: 'Telephone',
    value: business.telephone.trim(),
    href: 'tel:' + business.telephone.replace(/[^+\d]/g, ''),
  },
  {
    label: 'WhatsApp',
    value: features.whatsapp && business.whatsapp.trim() ? 'Chat on WhatsApp' : '',
    href: 'https://wa.me/' + business.whatsapp.replace(/\D/g, ''),
  },
  ...business.social
    .filter((s) => s.label.trim() && /^https:\/\//.test(s.url))
    .map((s) => ({ label: 'Social', value: s.label, href: s.url })),
].filter((c) => c.value);
