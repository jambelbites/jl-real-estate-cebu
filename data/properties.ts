export type PropertyCategory =
  | "House & Lot"
  | "Condominium"
  | "Townhouse"
  | "Residential Lots"
  | "Apartment Building"
  | "Warehouse";

export type PropertyStatus = "available" | "sold";

export type PropertyImage = {
  src: string;
  alt: string;
};

export type Property = {
  slug: string;
  name: string;
  location: string;
  category: PropertyCategory;
  images: PropertyImage[];
  priceLabel: string | null;
  bedrooms: number | null;
  bedroomLabel?: string;
  bathrooms: number | null;
  floorArea: number | null;
  lotArea: number | null;
  status: PropertyStatus;
  description: string;
  highlights: string[];
  note?: string;
  isPlaceholder: boolean;
  isFeatured?: boolean;
};

export const properties: Property[] = [
  {
    slug: "mandaue-cebu-port-warehouse-for-lease",
    name: "523 sqm Warehouse near Cebu Port",
    location: "Mandaue City, Cebu",
    category: "Warehouse",
    images: [
      {
        src: "/images/warehouse1.jpg",
        alt: "Interior of a high-ceiling concrete warehouse",
      },
      {
        src: "/images/warehouse.jpg",
        alt: "Well-lit warehouse interior with an even concrete floor",
      },
    ],
    priceLabel: "₱167,360/month · ₱320/sqm",
    bedrooms: null,
    bedroomLabel: "For lease",
    bathrooms: null,
    floorArea: 523,
    lotArea: null,
    status: "available",
    description:
      "A secure, flood-free warehouse for storage in Mandaue City, conveniently located near the Cebu Port Authority.",
    highlights: [
      "523 sqm leasable area",
      "High ceiling with well-lit interiors",
      "Advertised as flood-free",
      "24/7 security",
      "Even flooring and concrete structure",
      "Single-phase electricity and an in-unit CR",
      "No CUSA fee",
      "Monthly rent: ₱320/sqm, or ₱167,360; VAT-exclusive and less applicable EWT",
      "Lease terms: three months' advance and three months' deposit",
      "One-year minimum contract; postdated checks required",
      "Strictly for storage purposes only",
    ],
    note: "Confirm current availability and lease terms with John Loyd.",
    isPlaceholder: false,
    isFeatured: true,
  },
  {
    slug: "aduna-beach-villas",
    name: "Aduna Beach Villas — 1-Bedroom Villa",
    location: "Brgy. Guinsay, Danao City, Cebu",
    category: "House & Lot",
    images: [
      {
        src: "/images/aduna-beach-villas.jpg",
        alt: "Villa and swimming pool at Aduna Beach Villas",
      },
    ],
    priceLabel: "₱10.5M net",
    bedrooms: 1,
    bathrooms: 1,
    floorArea: 107,
    lotArea: 180,
    status: "available",
    description:
      "A ready-for-occupancy beach villa that has never been occupied, inside the Aduna Beach Villas subdivision in Danao City.",
    highlights: [
      "One-bedroom villa with toilet and bath",
      "180 sqm lot area and 107 sqm floor area",
      "Kitchen, service area, and carport",
      "Subdivision amenities include 24-hour security, clubhouse, swimming pool, and beach",
      "Spot cash or bank financing",
      "50% spot downpayment, with the remaining 50% spread over two years",
      "Move-in available after 50% downpayment",
    ],
    note: "Selling price: ₱10.5M net. Message John Loyd for more details and a viewing schedule.",
    isPlaceholder: false,
    isFeatured: true,
  },
  {
    slug: "sardinela-resort-residences",
    name: "Sardinela Resort & Residences",
    location: "Brgy. Tunga, Moalboal, Cebu",
    category: "Condominium",
    images: [
      {
        src: "/images/sardinela.jpg",
        alt: "Sardinela Resort & Residences entrance and resort-style grounds",
      },
      {
        src: "/images/sardinelaresort.jpg",
        alt: "Sardinela Resort & Residences condominium building",
      },
    ],
    priceLabel: "₱4.5M–₱10M+",
    bedrooms: null,
    bathrooms: null,
    floorArea: null,
    lotArea: null,
    status: "available",
    description:
      "Own a vacation home or investment property in Moalboal, with its beaches, adventures, and getaways nearby.",
    highlights: [
      "Resort-inspired condominium living",
      "Near the famous Sardine Run and Panagsama Beach",
      "Accessible to Basdaku White Beach",
      "Units start at ₱4.5M, with some priced at ₱10M+",
      "Bank financing available",
      "A lifestyle option for OFWs, families, and property investors",
    ],
    note: "Ask for sample computations, unit details, and current availability.",
    isPlaceholder: false,
  },
  {
    slug: "mactan-tower-4-beachfront-studio",
    name: "Tower 4 Beachfront Studio",
    location: "Mactan, Cebu",
    category: "Condominium",
    images: [
      {
        src: "/images/costamira.jpg",
        alt: "Beachfront condominium residences in Mactan",
      },
    ],
    priceLabel: "From ₱50,000 reservation",
    bedrooms: null,
    bedroomLabel: "Studio",
    bathrooms: null,
    floorArea: 23.54,
    lotArea: null,
    status: "available",
    description:
      "Tower 4, Option 3A. Spread the downpayment over 59 months for this beachfront studio, with a one-bedroom option also available.",
    highlights: [
      "Studio T403.003 · 23.54 sqm",
      "Total contract price: ₱6,265,512",
      "Promo discount: ₱100,000",
      "Reservation fee: ₱50,000",
      "Spot downpayment (2%): ₱73,400",
      "Monthly downpayment: ₱10,500 × 59 months (₱619,500 total)",
      "Total downpayment: ₱742,900 spread over 59 months",
      "Balance via bank financing (88%): ₱5,422,612",
      "One-bedroom T403.001 · 38.36 sqm: ₱80,000 reservation, ₱102,700 spot downpayment, ₱15,500 × 59 monthly downpayments, and ₱8,034,532 bank-financing balance",
      "Includes split-type air-conditioning, kitchen cabinets and countertop, range hood, tiled bathroom with fixtures and glass shower partition, and a sea-view balcony",
    ],
    note: "TLTS No. 068. Pricing is based on the October 10, 2026 Tower 4 price list and is subject to change and unit availability. Bank financing is subject to approval. Ask for the latest computation.",
    isPlaceholder: false,
  },
  {
    slug: "metropolis-2-single-attached-home",
    name: "Modern Single-Attached House & Lot",
    location: "Metropolis 2, Talamban, Cebu City",
    category: "House & Lot",
    images: [
      {
        src: "/images/metropolis-house.jpg",
        alt: "Modern single-attached house with two-car parking",
      },
    ],
    priceLabel: null,
    bedrooms: 3,
    bathrooms: 3,
    floorArea: 184,
    lotArea: 120,
    status: "available",
    description:
      "A bright, east-facing home in a low-density, exclusive subdivision with wide roads, designed for comfort and natural airflow.",
    highlights: [
      "Ongoing construction · ready for occupancy by April 2027",
      "184 sqm total floor area: 112 sqm building plus 72 sqm parking and outdoor space",
      "Three bedrooms, three toilet-and-bath, and a spacious two-car garage",
      "Living and dining area, porch, and master bedroom walk-in closet",
      "Kitchen cabinets and countertop",
      "Included: air-conditioning units in all bedrooms, master walk-in cabinet, Matimco main and bedroom doors, glass shower enclosures, gas burner and range hood",
      "Concrete fence and gate",
      "All-in package includes transfer taxes and move-in fees",
    ],
    note: "Clean documents. Contact John Loyd for the current price and availability.",
    isPlaceholder: false,
  },
  {
    slug: "preciousville-corner-townhouse",
    name: "Corner Townhouse with Sea View",
    location: "Preciousville Subdivision, Lagtang, Talisay City, Cebu",
    category: "Townhouse",
    images: [
      {
        src: "/images/preciousville.jpg",
        alt: "Corner townhouse in Preciousville Subdivision",
      },
      {
        src: "/images/preciousville1.jpg",
        alt: "Preciousville townhouse and surrounding neighborhood",
      },
    ],
    priceLabel: "₱1.2M",
    bedrooms: 2,
    bathrooms: 2,
    floorArea: null,
    lotArea: 47,
    status: "available",
    description:
      "An elevated corner townhouse with mountain and sea views in Preciousville Subdivision, near Kishanta Subdivision.",
    highlights: [
      "Two-storey corner house and lot",
      "47 sqm lot area",
      "Two bedrooms and two bathrooms",
      "Parking for two cars",
      "Elevated location; advertised as flood-free",
      "Panoramic mountain and sea views",
      "Walking distance to the public market",
      "About 5 minutes to Gaisano Mall Tabunok and Tabunok Church",
      "About 10 minutes to public and private schools",
      "About 12 minutes to banks and PLDT",
      "About 15 minutes to SM Seaside SRP, 20 minutes to South Gen Hospital, and 25 minutes to Cebu City",
    ],
    note: "Advertised at ₱1.2M. Confirm current price, availability, and travel times with the agent.",
    isPlaceholder: false,
  },
  {
    slug: "lataban-estates-residential-lots",
    name: "Lataban Estates",
    location: "Barangay Lataban, Liloan, Cebu",
    category: "Residential Lots",
    images: [
      {
        src: "/images/lataban.jpg",
        alt: "Highland residential lots at Lataban Estates",
      },
      {
        src: "/images/lataban1.jpg",
        alt: "Green mountain landscape surrounding Lataban Estates",
      },
    ],
    priceLabel: "₱5.8M–₱17M",
    bedrooms: null,
    bathrooms: null,
    floorArea: null,
    lotArea: null,
    status: "available",
    description:
      "An 80-hectare highland residential community by Duros Land, set in an elevated ridge location surrounded by greenery and mountain views.",
    highlights: [
      "Residential lots in an elevated highland community",
      "350 sqm — indicative price ₱5.8M",
      "500 sqm — indicative price ₱8.4M",
      "1,000 sqm — indicative price ₱17M",
      "Suitable for a home or long-term property investment",
    ],
    note: "Prices are indicative. Message John Loyd for updated inventory, payment terms, and site-viewing arrangements.",
    isPlaceholder: false,
  },
  {
    slug: "villa-rufina-apartment-compound-2",
    name: "Villa Rufina Apartment Compound 2",
    location: "Purok Central, Poblacion Occidental, Consolacion, Cebu",
    category: "Apartment Building",
    images: [
      {
        src: "/images/villarufina-exterior.jpg",
        alt: "Exterior of an apartment building at Villa Rufina Compound 2",
      },
    ],
    priceLabel: "₱15M · Slightly negotiable",
    bedrooms: null,
    bedroomLabel: "7 apartment units",
    bathrooms: null,
    floorArea: 250,
    lotArea: 1665,
    status: "available",
    description:
      "A seven-unit apartment compound with existing rental units and vacant space for potential expansion.",
    highlights: [
      "Titled lot area: 1,665 sqm",
      "Total floor area: 250 sqm",
      "Seven units: two small 2-bedroom units, four regular 2-bedroom units, and one studio",
      "Walking distance to the National Highway",
      "Individual VECO and water meters per unit",
      "MCWD and deep-well water sources",
      "Updated real property taxes",
      "Fire insurance coverage until June 2027",
      "Vacant areas available for potential additional apartment buildings",
      "Seller pays capital gains tax; buyer pays transfer tax, DST, and other applicable taxes and fees",
    ],
    note: "Ask John Loyd for details or a private site viewing. Confirm current price and terms.",
    isPlaceholder: false,
  },
];
