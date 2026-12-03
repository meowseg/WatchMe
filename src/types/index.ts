export type GenderCategory = "Men's" | "Women's" | 'Unisex';
export type WatchType = 'Classic' | 'Chronograph' | 'Automatic' | 'Everyday';
export type AvailabilityStatus = 'In Stock' | 'Limited Stock' | 'By Inquiry';

export interface WatchSpecifications {
  brand: string;
  model: string;
  category: string;
  movement: string;
  caseMaterial: string;
  caseDiameter: string;
  caseThickness: string;
  dialColour: string;
  strapMaterial: string;
  crystal: string;
  waterResistance: string;
  powerReserve?: string;
  warranty: string;
}

export interface WatchProduct {
  id: string;
  slug: string;
  name: string;
  reference: string;
  brand: string;
  price: number;
  originalPrice?: number;
  badge?: 'New Arrival' | 'Best Seller' | 'Limited Edition';
  gender: GenderCategory;
  watchType: WatchType;
  strapMaterial: 'Leather' | 'Stainless Steel' | 'Mesh' | 'Rubber';
  caseMaterial: 'Stainless Steel' | 'Champagne Gold PVD' | 'Titanium';
  dialColour: string;
  movementType: 'Automatic' | 'Manual Mechanical' | 'Quartz';
  availability: AvailabilityStatus;
  shortDescription: string;
  description: string;
  colourAndMaterial: string;
  warrantyInfo: string;
  deliveryInfo: string;
  images: {
    main: string;
    gallery: {
      url: string;
      label: string;
    }[];
  };
  specifications: WatchSpecifications;
  featured?: boolean;
  isNewArrival?: boolean;
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
  filterParam: {
    gender?: GenderCategory;
    watchType?: WatchType;
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  customerName: string;
  location: string;
  rating: number;
  productPurchased: string;
  isSample: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}
