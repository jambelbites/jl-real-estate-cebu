export type PropertyCategory =
  | "House & Lot"
  | "Condominium"
  | "Townhouse"
  | "Residential Lots";

export type PropertyStatus = "available" | "sold";

export type Property = {
  slug: string;
  name: string;
  location: string;
  category: PropertyCategory;
  image: string;
  imageAlt: string;
  price: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  floorArea: number | null;
  lotArea: number | null;
  status: PropertyStatus;
  description: string;
  isPlaceholder: boolean;
};

// Replace these clearly marked samples with verified listings before publishing.
export const properties: Property[] = [
  {
    slug: "sample-cebu-residence",
    name: "Sample Cebu Residence",
    location: "Cebu, Philippines",
    category: "House & Lot",
    image: "/images/sample-residence.png",
    imageAlt: "Placeholder image of a contemporary residence",
    price: null,
    bedrooms: null,
    bathrooms: null,
    floorArea: null,
    lotArea: null,
    status: "available",
    description:
      "Sample listing only. Replace this description and all specifications with verified property information before publishing.",
    isPlaceholder: true,
  },
  {
    slug: "sample-city-condominium",
    name: "Sample City Condominium",
    location: "Cebu, Philippines",
    category: "Condominium",
    image: "/images/sample-condominium.png",
    imageAlt: "Placeholder image of a modern residential property",
    price: null,
    bedrooms: null,
    bathrooms: null,
    floorArea: null,
    lotArea: null,
    status: "available",
    description:
      "Sample listing only. Replace this description and all specifications with verified property information before publishing.",
    isPlaceholder: true,
  },
  {
    slug: "sample-townhouse",
    name: "Sample Townhouse",
    location: "Cebu, Philippines",
    category: "Townhouse",
    image: "/images/sample-townhouse.png",
    imageAlt: "Placeholder image of a townhouse property",
    price: null,
    bedrooms: null,
    bathrooms: null,
    floorArea: null,
    lotArea: null,
    status: "available",
    description:
      "Sample listing only. Replace this description and all specifications with verified property information before publishing.",
    isPlaceholder: true,
  },
];
