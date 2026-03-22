export const SITE_SINCE_YEAR = 1995;

export const SITE_CONTACT = {
  city: "Casablanca, Morocco",
  addressLines: [
    "Angle Boulevard d'Anfa et",
    "Rue Moulay Youssef, 5ème étage",
    "20000 Casablanca, Morocco",
  ],
  email: "contact@arpio-architects.com",
  phoneDisplay: "+212 5 22 45 67 89",
  phoneLink: "+212522456789",
  officeHours: "Mon-Fri from 9am to 6pm",
};

export const SITE_SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/" },
];

export function getYearsOfLegacy(
  currentYear = new Date().getFullYear(),
): number {
  return Math.max(0, currentYear - SITE_SINCE_YEAR);
}
