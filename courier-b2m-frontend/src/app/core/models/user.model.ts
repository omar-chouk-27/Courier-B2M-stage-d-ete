export interface User {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  role: 'ADMIN' | 'WORKER' | 'COURIER';
  active: boolean;
  profilePictureUrl?: string;
  currentLatitude?: number;
  currentLongitude?: number;
  lastLocationUpdate?: Date;
  createdAt?: Date;
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  password: string;
  phone: string;
  role: 'ADMIN' | 'WORKER' | 'COURIER';
}
