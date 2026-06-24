/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'nails' | 'makeup' | 'skin';
  price: number;
  duration: string;
  description: string;
  isPopular?: boolean;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  specialties: string[];
  availability: {
    days: string[]; // e.g., ['Monday', 'Tuesday', 'Wednesday']
    hours: string[]; // e.g., ['09:00', '10:00', '11:00']
  };
}

export interface Booking {
  id: string;
  serviceId: string;
  stylistId: string;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
  status: 'pending' | 'confirmed';
}

export interface LookbookItem {
  id: string;
  title: string;
  category: 'styling' | 'color' | 'nails' | 'makeup';
  imageUrl: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  service: string;
}
