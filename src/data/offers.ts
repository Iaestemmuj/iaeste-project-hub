/**
 * Offer model and local seed data. Read and written only through
 * src/services/offersService.ts; later the seed is replaced by Firestore.
 */

export type OfferType = "AC" | "COBE";

export interface Offer {
  id: string;
  type: OfferType;
  country: string;
  offerCode: string;
  title: string;
  /** Optional second line under the title. */
  subtitle?: string;
  /** Field / branch. */
  field: string;
  description: string;
  duration: string;
  suitableYear: string;
  /** ISO date (yyyy-mm-dd), or empty when not announced. */
  deadline: string;
  /** Google Form link opened by APPLY; empty until the form is published. */
  applyUrl: string;
  isActive: boolean;
}

export const seedOffers: readonly Offer[] = [
  {
    id: "ac-sample-np",
    type: "AC",
    country: "",
    offerCode: "",
    title: "Sample NP",
    subtitle: "1. Dummy Nomination Package",
    field: "",
    description:
      "All the nominated candidates are requested to take reference from this nomination package. Scans should be proper and in A4 Size, Portrait mode.",
    duration: "",
    suitableYear: "",
    deadline: "",
    applyUrl: "",
    isActive: true,
  },
  {
    id: "cobe-cz-2026-100011",
    type: "COBE",
    country: "Czech Republic",
    offerCode: "CZ-2026-100011",
    title: "",
    field: "Computer Science",
    description: "",
    duration: "",
    suitableYear: "",
    deadline: "",
    applyUrl: "",
    isActive: true,
  },
  {
    id: "cobe-de-2026-1006-4",
    type: "COBE",
    country: "Germany",
    offerCode: "DE-2026-1006-4",
    title: "",
    field: "Chemical/Mechanical Engineering (4th year)",
    description: "",
    duration: "",
    suitableYear: "4th year",
    deadline: "",
    applyUrl: "",
    isActive: true,
  },
];
