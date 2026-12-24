import type { Availability, PropertyCategory } from "@/lib/constants";

export type Highlight = { title: string; description: string };

export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: PropertyCategory;
  configuration: string | null;
  description: string | null;
  total_price: number | null;
  price_per_sqft: number | null;
  plot_dimensions: string | null;
  area: string | null;
  road_frontage: string | null;
  inclusions: string[];
  highlights: Highlight[];
  cover_image: string | null;
  gallery: string[];
  is_featured: boolean;
  is_published: boolean;
  availability: Availability;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

/** Short property record for dropdowns and the showcase. */
export type PropertyOption = Pick<Property, "id" | "title" | "slug" | "location" | "area" | "availability">;

export type ShowcaseProperty = Pick<Property, "id" | "title" | "slug" | "cover_image" | "gallery">;

export type Slide = {
  id: string;
  tagline: string | null;
  title: string;
  description: string | null;
  image_url: string | null;
  primary_label: string | null;
  primary_href: string | null;
  secondary_label: string | null;
  secondary_href: string | null;
  sort_order: number;
  is_active: boolean;
};

export type EnquiryStatus = "new" | "contacted" | "closed";

export type Enquiry = {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string | null;
  phone: string;
  plot_preference: string | null;
  preferred_visit_date: string | null;
  message: string | null;
  property_id: string | null;
  /** Copy of the property's details, saved when the enquiry was sent */
  property_title: string | null;
  property_slug: string | null;
  property_location: string | null;
  property_configuration: string | null;
  property_area: string | null;
  property_total_price: number | null;
  property_price_per_sqft: number | null;
  source: string;
  status: EnquiryStatus;
  created_at: string;
};

/** Shape returned by every form server action. */
export type FormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  /** Enquiry form only: WhatsApp link with the enquiry details filled in */
  whatsappUrl?: string;
};
