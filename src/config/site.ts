// Business details used across the site. Edit here — every page picks it up.
// TODO (Marvel Spaces): phone, email, address, map location and licence below are
// PLACEHOLDERS. Replace them with the client's real details before launch.
export const siteConfig = {
  name: "Marvel Spaces",
  shortName: "Marvel Spaces",
  tagline: "Your vision. Our spaces.",
  description:
    "Marvel Spaces helps you find and buy the right property: residential plots, apartments, villas and commercial spaces.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+91 00000 00000",
  email: "info@marvelspaces.example",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999",
  address: ["Office address line 1", "City, State PIN", "India"],
  /** Text used for the Google Maps embed on the contact page. */
  mapQuery: "Pune, Maharashtra, India",
  /**
   * Registration shown as a badge on the About page (e.g. "RERA Registered: P52100012345"
   * or "Shop Act Licence Registered"). Leave empty to hide the badge.
   */
  licence: "",
  nav: [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    { label: "About us", href: "/about" },
    { label: "Contact us", href: "/contact" },
  ],
  footerLinks: {
    quick: [
      { label: "Product", href: "/properties" },
      { label: "Information", href: "/about" },
    ],
    about: [
      { label: "Company", href: "/about" },
      { label: "Site Map", href: "/sitemap.xml" },
    ],
  },
} as const;
