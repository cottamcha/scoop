export const business = {
  name: 'scoop.',
  description:
    'Dog waste removal for UK gardens. We pick up the poo, bag it and put it in your designated bin on your property.',
  email: '',
  telephone: '',
  whatsapp: '',
  hours: '',
  social: [] as { label: string; url: string }[],
  site: import.meta.env.PUBLIC_SITE_URL || '',
};
export const reviews: { author: string; quote: string }[] = [];
