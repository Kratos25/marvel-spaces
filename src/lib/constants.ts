export const PROPERTY_CATEGORIES = [
  { value: "residential_apartments", label: "Residential Apartments" },
  { value: "residential_plots", label: "Residential Plots" },
  { value: "villas_row_houses", label: "Villas & Row Houses" },
  { value: "commercial", label: "Commercial Properties" },
  { value: "integrated_townships", label: "Integrated Townships" },
] as const;

export type PropertyCategory = (typeof PROPERTY_CATEGORIES)[number]["value"];

export const CATEGORY_VALUES = PROPERTY_CATEGORIES.map((c) => c.value) as [
  PropertyCategory,
  ...PropertyCategory[],
];

export function isCategory(value: unknown): value is PropertyCategory {
  return typeof value === "string" && (CATEGORY_VALUES as string[]).includes(value);
}

export function categoryLabel(value: string) {
  return PROPERTY_CATEGORIES.find((c) => c.value === value)?.label ?? value;
}

export const AVAILABILITY_OPTIONS = [
  { value: "available", label: "Available" },
  { value: "booked", label: "Booked" },
  { value: "sold", label: "Sold" },
] as const;

export type Availability = (typeof AVAILABILITY_OPTIONS)[number]["value"];

export function isAvailability(value: unknown): value is Availability {
  return AVAILABILITY_OPTIONS.some((a) => a.value === value);
}

export function availabilityLabel(value: string) {
  return AVAILABILITY_OPTIONS.find((a) => a.value === value)?.label ?? value;
}

export const ENQUIRY_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
] as const;

export const MEDIA_BUCKET = "media";
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
export const PROPERTIES_PAGE_SIZE = 6;
