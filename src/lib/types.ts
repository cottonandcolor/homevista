export type PropertyType = "HOUSE" | "CONDO" | "TOWNHOUSE" | "LAND" | "APARTMENT";
export type ListingStatus = "ACTIVE" | "PENDING" | "SOLD" | "DRAFT";
export type Role = "AGENT" | "BUYER";

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat?: number | null;
  lng?: number | null;
  beds: number;
  baths: number;
  sqft: number;
  lotSize?: number | null;
  yearBuilt?: number | null;
  type: PropertyType;
  status: ListingStatus;
  images: string[];
  amenities: string[];
  agentId: string;
  agent?: {
    id: string;
    name?: string | null;
    email: string;
  };
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface SearchFilters {
  query?: string;
  type?: PropertyType | "";
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  minSqft?: number;
  maxSqft?: number;
  status?: ListingStatus | "";
  city?: string;
}
