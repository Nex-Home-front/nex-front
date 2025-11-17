export const CONTACT_DETAILS = {
  phone: {
    label: "Телефон",
    value: "+1 (800) 555-12-34",
    href: "tel:+18005551234",
  },
  email: {
    label: "Почта",
    value: "nexhome.contact@gmail.com",
    href: "mailto:nexhome.contact@gmail.com",
  },
  address: {
    label: "Адрес",
    value: "Алания, ул. — заглушка",
    href: "https://maps.app.goo.gl/7s9y9y9y9y9y9y9y9y",
  },
} as const;

export const CONTACT_LIST = [
  CONTACT_DETAILS.phone,
  CONTACT_DETAILS.email,
  CONTACT_DETAILS.address,
];


