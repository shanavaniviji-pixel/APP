import {
  Room,
  Booking,
  Feedback,
  HotelInfo,
  AppNotification,
  User,
  HotelStats,
  LanguageCode,
} from '../types';

const API_BASE = '/api';

export const hotelRepository = {
  // --- Hotel Info ---
  async getHotelInfo(): Promise<HotelInfo> {
    try {
      const res = await fetch(`${API_BASE}/hotel-info`);
      if (!res.ok) throw new Error('Failed to fetch hotel info');
      return await res.json();
    } catch (e) {
      console.warn('Using local hotel info fallback');
      const { initialHotelInfo } = await import('../data/initialData');
      return initialHotelInfo;
    }
  },

  async updateHotelInfo(info: Partial<HotelInfo>): Promise<HotelInfo> {
    const res = await fetch(`${API_BASE}/hotel-info`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(info),
    });
    if (!res.ok) throw new Error('Failed to update hotel info');
    const data = await res.json();
    return data.hotelInfo;
  },

  // --- Rooms ---
  async getRooms(params?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    adults?: number;
    checkIn?: string;
    checkOut?: string;
  }): Promise<Room[]> {
    try {
      const query = new URLSearchParams();
      if (params?.category) query.append('category', params.category);
      if (params?.minPrice) query.append('minPrice', String(params.minPrice));
      if (params?.maxPrice) query.append('maxPrice', String(params.maxPrice));
      if (params?.adults) query.append('adults', String(params.adults));
      if (params?.checkIn) query.append('checkIn', params.checkIn);
      if (params?.checkOut) query.append('checkOut', params.checkOut);

      const res = await fetch(`${API_BASE}/rooms?${query.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch rooms');
      return await res.json();
    } catch (e) {
      console.warn('Using local rooms fallback');
      const { initialRooms } = await import('../data/initialData');
      return initialRooms;
    }
  },

  async getRoomById(id: string): Promise<Room> {
    const res = await fetch(`${API_BASE}/rooms/${id}`);
    if (!res.ok) throw new Error('Failed to fetch room');
    return await res.json();
  },

  async createRoom(room: Partial<Room>): Promise<Room> {
    const res = await fetch(`${API_BASE}/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(room),
    });
    if (!res.ok) throw new Error('Failed to create room');
    return await res.json();
  },

  async updateRoom(id: string, updates: Partial<Room>): Promise<Room> {
    const res = await fetch(`${API_BASE}/rooms/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update room');
    return await res.json();
  },

  async updateRoomStatus(id: string, status: Room['status']): Promise<Room> {
    const res = await fetch(`${API_BASE}/rooms/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Failed to update room status');
    const data = await res.json();
    return data.room;
  },

  async deleteRoom(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/rooms/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete room');
  },

  // --- Bookings ---
  async getBookings(params?: { userId?: string; role?: string; status?: string }): Promise<Booking[]> {
    try {
      const query = new URLSearchParams();
      if (params?.userId) query.append('userId', params.userId);
      if (params?.role) query.append('role', params.role);
      if (params?.status) query.append('status', params.status);

      const res = await fetch(`${API_BASE}/bookings?${query.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch bookings');
      return await res.json();
    } catch (e) {
      console.warn('Using local bookings fallback');
      const { initialBookings } = await import('../data/initialData');
      return initialBookings;
    }
  },

  async createBooking(bookingData: any): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to create booking');
    }
    return await res.json();
  },

  async cancelBooking(id: string, reason: string): Promise<{ booking: Booking; cancellation: any }> {
    const res = await fetch(`${API_BASE}/bookings/${id}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to cancel booking');
    }
    return await res.json();
  },

  async checkInGuest(
    bookingId: string,
    details: { keyCardNumber?: string; receptionistNotes?: string; assignedRoomNumber?: string } = {}
  ): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings/${bookingId}/check-in`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(details),
    });
    if (!res.ok) throw new Error('Failed to check in guest');
    const data = await res.json();
    return data.booking;
  },

  async checkOutGuest(bookingId: string): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings/${bookingId}/check-out`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error('Failed to check out guest');
    const data = await res.json();
    return data.booking;
  },

  // --- Stats ---
  async getStats(): Promise<HotelStats> {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return await res.json();
  },

  // --- Feedback ---
  async getFeedback(): Promise<Feedback[]> {
    const res = await fetch(`${API_BASE}/feedback`);
    if (!res.ok) throw new Error('Failed to fetch feedback');
    return await res.json();
  },

  async submitFeedback(feedback: Partial<Feedback>): Promise<Feedback> {
    const res = await fetch(`${API_BASE}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedback),
    });
    if (!res.ok) throw new Error('Failed to submit feedback');
    return await res.json();
  },

  async replyToFeedback(id: string, reply: string): Promise<Feedback> {
    const res = await fetch(`${API_BASE}/feedback/${id}/reply`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adminReply: reply }),
    });
    if (!res.ok) throw new Error('Failed to reply to feedback');
    const data = await res.json();
    return data.feedback;
  },

  // --- Notifications ---
  async getNotifications(role: string, userId?: string): Promise<AppNotification[]> {
    const query = new URLSearchParams();
    query.append('role', role);
    if (userId) query.append('userId', userId);
    const res = await fetch(`${API_BASE}/notifications?${query.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch notifications');
    return await res.json();
  },

  async markNotificationRead(id: string): Promise<void> {
    await fetch(`${API_BASE}/notifications/${id}/read`, { method: 'PATCH' });
  },

  // --- Users & Staff ---
  async getUsers(): Promise<User[]> {
    const res = await fetch(`${API_BASE}/users`);
    if (!res.ok) throw new Error('Failed to fetch users');
    return await res.json();
  },

  async createUser(user: Partial<User>): Promise<User> {
    const res = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error('Failed to create user');
    return await res.json();
  },

  // --- AI Concierge Chat ---
  async sendChatMessage(
    message: string,
    language: LanguageCode = 'en',
    history?: { role: 'user' | 'model'; text: string }[]
  ): Promise<{ reply: string; suggestions?: string[] }> {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, language, history }),
    });
    if (!res.ok) throw new Error('Failed to communicate with AI Concierge');
    return await res.json();
  },
};
