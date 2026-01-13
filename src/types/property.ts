export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  images: string[];
  type: 'Villa' | 'Cabin' | 'Apartment' | 'Beach House' | 'Treehouse';
  beds: number;
  baths: number;
  guests: number;
  amenities: string[];
  featured?: boolean;
}

export interface SearchParams {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
}

export interface FilterState {
  priceRange: [number, number];
  propertyTypes: string[];
  amenities: string[];
}
