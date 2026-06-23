export interface DatePriceOverride {
  id: string;
  startDate: string;
  endDate: string;
  price: number;
  labelHe: string;
}

export interface Apartment {
  id: string;
  name: string;
  nameHe: string;
  sloganHe: string;
  descriptionHe: string;
  pricePerNight: number; // fallback/default
  priceMidweek: number;
  priceWeekend: number;
  priceOverrides?: DatePriceOverride[];
  slug: string;
  images: string[];
  amenities: {
    id: string;
    labelHe: string;
    icon: string; // lucide icon identifier
  }[];
  maxGuests: number;
  maxChildren: number;
  cityHe: string;
  addressHe: string;
  parkingInfoHe: string;
}

export interface BookingDetails {
  apartmentId: string;
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  guestName: string;
  rating: number;
  text: string;
  date: string;
  apartmentName: string;
}
