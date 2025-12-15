
export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  description: string;
  location: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  isAdmin: boolean;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  timestamp: string;
}