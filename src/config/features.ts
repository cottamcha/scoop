export const features = {
  pricing: true,
  onlineEnquiries: import.meta.env.PUBLIC_ENQUIRIES === 'true',
  contactMessages: import.meta.env.PUBLIC_CONTACT_MESSAGES === 'true',
  whatsapp: false,
  reviews: false,
  calculator: true,
  coverage: true,
  blog: false,
};
