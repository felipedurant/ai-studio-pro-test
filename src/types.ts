export interface Campus {
  id: string;
  name: string;
  x: number; // Percentage on visual map coordinate (0 - 100)
  y: number;
  color: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  course: string;
  semester: number;
  isVerified: boolean;
  verifiedEmail: string;
  role: 'driver' | 'passenger' | 'both';
  pixKey?: string;
  vehicle?: {
    model: string;
    plate: string;
    color: string;
  };
}

export interface PassengerRegistration {
  studentId: string;
  name: string;
  avatar: string;
  course: string;
  status: 'approved' | 'pending' | 'rejected';
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  driverRating: number;
  originName: string;
  destinationName: string;
  time: string;
  days: string[]; // e.g. ["Seg", "Ter", "Qua", "Qui", "Sex"]
  availableSeats: number;
  totalSeats: number;
  pricePerPassenger: number;
  status: 'scheduled' | 'active' | 'completed' | 'canceled';
  passengers: PassengerRegistration[];
  routePath: { x: number; y: number }[]; // Predefined track points on the mock map
  currentPathIndex: number;
  recurrent: boolean;
  description?: string;
}

export interface Message {
  id: string;
  rideId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'schedule_change' | 'seat_request' | 'expense_paid' | 'general' | 'ride_started';
  title: string;
  text: string;
  timestamp: string;
  unread: boolean;
  rideId?: string;
}

export interface Review {
  id: string;
  rideId: string;
  reviewerId: string;
  reviewerName: string;
  reviewerAvatar: string;
  ratedUserId: string;
  rating: number;
  comment: string;
  tags: string[];
  date: string;
}

export const CAMPUSES: Campus[] = [
  { id: 'campus_centro', name: 'Campus Centro (Reitoria)', x: 18, y: 72, color: '#f59e0b' },
  { id: 'campus_maracana', name: 'Campus Maracanã (Engenharia)', x: 42, y: 35, color: '#3b82f6' },
  { id: 'campus_saude', name: 'Campus Saúde (Medicina e Biologia)', x: 80, y: 22, color: '#10b981' },
  { id: 'campus_tecnologia', name: 'Polo Tecnológico', x: 74, y: 82, color: '#8b5cf6' },
  { id: 'estacao_metro', name: 'Estação Metrô Universitária', x: 48, y: 68, color: '#ec4899' },
  { id: 'moradia_estudantil', name: 'Alojamento / Moradia Universitária', x: 15, y: 18, color: '#14b8a6' }
];
