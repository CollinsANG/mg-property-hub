export type PropertyType = 'land' | 'house' | 'apartment';
export type PropertyStatus = 'available' | 'reserved' | 'sold';
export type ServiceProgress = 'listed' | 'reserved' | 'payment_pending' | 'fully_paid' | 'sold';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  description: string;
  images: string[];
  status: PropertyStatus;
  serviceProgress: ServiceProgress;
  location: {
    city: string;
    area: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  features: {
    bedrooms?: number;
    bathrooms?: number;
    size: number;
    sizeUnit: 'sqft' | 'sqm' | 'acres';
  };
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;
  phone?: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  propertyId: string;
  amount: number;
  paymentMethod: 'mtn' | 'airtel' | 'visa';
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}
