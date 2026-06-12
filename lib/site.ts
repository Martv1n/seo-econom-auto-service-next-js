export const siteConfig = {
  name: "ECONOM AUTO SERVICE",
  shortName: "ECONOM",
  description:
    "Profesjonalna naprawa i serwis samochodów we Wrocławiu. Trafna diagnostyka, przejrzyste ceny i gwarancja na wykonane usługi.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://econom-auto-service.pl",
  phoneDisplay: "+48 123 456 789",
  phone: "+48123456789",
  email: "serwis@econom-auto.pl",
  address: "ul. Przemysłowa 12, Wrocław",
  city: "Wrocław",
  postalCode: "50-001",
  coordinates: {
    latitude: 51.1079,
    longitude: 17.0385,
  },
  hours: [
    "Pon.–Pt.: 08:00–19:00",
    "Sob.: 09:00–17:00",
    "Niedz.: po wcześniejszym umówieniu",
  ],
  telegram: "https://t.me/econom_auto_service",
  whatsapp: "https://wa.me/48123456789",
  instagram: "https://instagram.com/econom_auto_service",
  mapEmbed:
    "https://www.google.com/maps?q=51.1079,17.0385&z=14&output=embed",
};

export const navItems = [
  { href: "#about", label: "O nas" },
  { href: "#services", label: "Usługi" },
  { href: "#process", label: "Jak działamy" },
  { href: "#reviews", label: "Opinie" },
  { href: "#contacts", label: "Kontakt" },
];
