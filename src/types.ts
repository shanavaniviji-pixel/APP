export type UserRole = 'customer' | 'receptionist' | 'admin';

export type LanguageCode = 'en' | 'kn' | 'ta' | 'hi';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  joinedDate: string;
  loyaltyTier?: 'Silver' | 'Gold' | 'Platinum' | 'Diamond';
  loyaltyPoints?: number;
  idType?: 'Passport' | 'Aadhaar' | 'Driving License' | 'Voter ID';
  idNumber?: string;
}

export type RoomCategoryType = 
  | 'Deluxe King Room'
  | 'Ocean View Villa'
  | 'Executive Club Suite'
  | 'Presidential Luxury Suite'
  | 'Garden Cottage'
  | 'Family Suite';

export type RoomStatus = 'available' | 'occupied' | 'dirty' | 'cleaning' | 'maintenance';

export interface RoomAmenity {
  id: string;
  name: string;
  icon: string;
}

export interface Room {
  id: string;
  roomNumber: string;
  title: string;
  category: RoomCategoryType;
  description: string;
  pricePerNight: number;
  originalPrice?: number;
  capacity: {
    adults: number;
    children: number;
  };
  sizeSqFt: number;
  bedType: string;
  viewType: string;
  floor: number;
  amenities: string[];
  images: string[];
  status: RoomStatus;
  rating: number;
  reviewsCount: number;
  isPopular?: boolean;
  featured?: boolean;
}

export type BookingStatus = 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';
export type PaymentStatus = 'paid' | 'pending' | 'refunded' | 'partially_refunded';
export type PaymentMethod = 'card' | 'upi' | 'cash' | 'netbanking' | 'pay_at_hotel';
export type RefundStatus = 'none' | 'eligible' | 'processing' | 'refunded' | 'rejected';

export interface GuestInfo {
  fullName: string;
  email: string;
  phone: string;
  idType?: string;
  idNumber?: string;
  specialRequests?: string;
  address?: string;
}

export interface BookingAddon {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export interface CancellationInfo {
  reason: string;
  requestedAt: string;
  processedAt?: string;
  refundPercentage: number;
  refundAmount: number;
  refundStatus: RefundStatus;
  refundTransactionId?: string;
  processedBy?: string;
}

export interface Booking {
  id: string;
  bookingReference: string;
  userId: string;
  userRole: UserRole;
  roomId: string;
  roomNumber: string;
  roomTitle: string;
  roomCategory: RoomCategoryType;
  roomImage: string;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  nights: number;
  adults: number;
  children: number;
  guestInfo: GuestInfo;
  addons: BookingAddon[];
  basePrice: number;
  addonsPrice: number;
  taxes: number;
  discount: number;
  promoCode?: string;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  bookingStatus: BookingStatus;
  cancellation?: CancellationInfo;
  checkedInAt?: string;
  checkedOutAt?: string;
  assignedKeyCard?: string;
  receptionistNotes?: string;
  createdAt: string;
}

export interface Feedback {
  id: string;
  bookingId?: string;
  userId?: string;
  guestName: string;
  guestEmail: string;
  rating: number;
  title: string;
  comment: string;
  category: 'cleanliness' | 'service' | 'comfort' | 'dining' | 'value' | 'overall';
  roomCategory?: string;
  createdAt: string;
  adminReply?: string;
  repliedAt?: string;
  status: 'published' | 'pending' | 'archived';
}

export interface HotelInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  phone: string;
  email: string;
  website: string;
  checkInTime: string;
  checkOutTime: string;
  cancellationFreeHours: number; // e.g. 48 hours for 100% refund
  cancellationPartialHours: number; // e.g. 24 hours for 50% refund
  cancellationPartialRefundPercent: number; // e.g. 50
  taxRatePercent: number; // e.g. 12% GST
  amenities: { name: string; description: string; icon: string }[];
  diningOptions: { name: string; cuisine: string; timing: string; description: string }[];
  spaServices: { name: string; duration: string; price: number; description: string }[];
}

export interface AppNotification {
  id: string;
  userId?: string;
  targetRole?: UserRole | 'all';
  title: string;
  message: string;
  type: 'booking' | 'cancellation' | 'checkin' | 'checkout' | 'refund' | 'system';
  read: boolean;
  timestamp: string;
  referenceId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export interface HotelStats {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  maintenanceRooms: number;
  occupancyRate: number;
  totalBookings: number;
  todayArrivals: number;
  todayDepartures: number;
  totalRevenue: number;
  monthlyRevenue: { month: string; revenue: number; bookings: number }[];
  cancellationsCount: number;
  cancellationRate: number;
  averageRating: number;
  recentActivities: { id: string; action: string; time: string; type: string }[];
}
