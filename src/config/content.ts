import { Fence, Home, Mountain, Trees, type LucideIcon } from "lucide-react";

// Static marketing copy & images from the wireframes.
// Images live in /public/images — replace the placeholders with real photos (same file names).
// Full list with sizes and where each one appears: public/images/IMAGES.md

export type Feature = { icon: LucideIcon; title: string; description: string };

export const features: Feature[] = [
  { icon: Mountain, title: "Scenic Surroundings", description: "Experience the greenery, hills and natural landscape of Tamhini Valley." },
  { icon: Home, title: "Farmhouse Lifestyle", description: "Create your own countryside retreat away from the everyday rush." },
  { icon: Fence, title: "Farm Plot Ownership", description: "Explore available plot sizes and find a property that suits your plans." },
  { icon: Trees, title: "Leisure & Nature", description: "Discover the project's resort and recreational facilities." },
];

export const services = [
  {
    title: "Channel Partner Services",
    description:
      "As a channel partner, we specialise in connecting buyers with sellers, negotiating deals and facilitating smooth property transactions in real estate.",
  },
  {
    title: "Market Expertise",
    description:
      "Our team has in-depth knowledge of the local real estate market, so we can offer useful insights and strategic advice.",
  },
  {
    title: "Customized Solutions",
    description:
      "Every client and property is different. Our approach is tailored to the individual needs and goals of our partners.",
  },
];

export const whatWeDo = [
  { title: "Industry Expertise", description: "Our team brings seasoned professionals with extensive experience in the real estate sector." },
  { title: "Client-Centric Approach", description: "We put clients' needs first through transparent communication and personalised service." },
  { title: "Strategic Partnerships", description: "Strong partnerships with leading developers, agents and industry stakeholders give you a wider choice of properties." },
];

/** Add a `logo` path (e.g. "/associates/lodha.png") to show an image instead of the name. */
export const associates: { name: string; logo?: string }[] = [
  { name: "Saheel" },
  { name: "Lodha" },
  { name: "VTP Realty" },
  { name: "Yashada Realty" },
  { name: "Kohinoor" },
  { name: "Godrej Properties" },
];

export const faqs = [
  {
    question: "What is the starting price of a farm plot?",
    answer: "The displayed starting rate is ₹358 per sq. ft. Confirm the latest rate and the plots to which it applies with our team.",
  },
  {
    question: "What plot sizes are available?",
    answer: "Plots start from around 11 Gunta (8,800 sq. ft.). Larger and combined plots are available on request.",
  },
  {
    question: "How do I book a site visit?",
    answer: "Use the contact form or the WhatsApp button and pick a preferred date. Our team will confirm the visit and share directions.",
  },
  {
    question: "Can I visit the property before making a decision?",
    answer: "Yes. We encourage every buyer to visit the site, walk the plots and meet our team before deciding.",
  },
  {
    question: "What amenities are available at the resort and club?",
    answer: "Plot owners get access to the adjoining 2-acre resort club. Ask our team for the current list of facilities.",
  },
];

export const tamhini = {
  /**
   * URL slug of the Tamhini Valley property in the admin panel.
   * "Book a site visit" and "Enquire about plots" buttons pre-select it on the
   * contact form. If no published property has this slug, the form simply
   * asks the visitor to choose one.
   */
  enquirySlug: "godrej-eden-estate",
  stats: [
    { value: "35+", label: "Plots" },
    { value: "12.5 Acre", label: "Area" },
    { value: "₹358", label: "Per sq. ft" },
  ],
  layout: [
    { value: "9 M", label: "Wide Side Road" },
    { value: "7.5 M", label: "Internal Roads" },
    { value: "2 Acre", label: "Resort Space" },
  ],
};

export const images = {
  hero: "/images/hero-1.jpg",
  aboutBuilding: "/images/about-building.jpg",
  aboutVilla: "/images/about-villa.jpg",
  aboutGallery: ["/images/about-1.jpg", "/images/about-2.jpg", "/images/about-3.jpg"],
  vision: ["/images/vision-1.jpg", "/images/vision-2.jpg"],
  coreCompetencies: "/images/core-competencies.jpg",
  tamhini: ["/images/tamhini-1.jpg", "/images/tamhini-2.jpg", "/images/tamhini-3.jpg"],
  layoutMap: "/images/layout-map.jpg",
  ctaBanner: "/images/cta-banner.jpg",
  shopAct: "/images/shop-act.jpg",
};
