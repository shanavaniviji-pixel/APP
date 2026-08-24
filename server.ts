import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import {
  initialHotelInfo,
  initialRooms,
  initialBookings,
  initialFeedback,
  initialNotifications,
  initialUsers,
} from './src/data/initialData.js';
import {
  Room,
  Booking,
  Feedback,
  HotelInfo,
  AppNotification,
  User,
  CancellationInfo,
  HotelStats,
} from './src/types.js';

dotenv.config();

// In-Memory Database Store for live operations
let hotelInfoStore: HotelInfo = { ...initialHotelInfo };
let roomsStore: Room[] = [...initialRooms];
let bookingsStore: Booking[] = [...initialBookings];
let feedbackStore: Feedback[] = [...initialFeedback];
let notificationsStore: AppNotification[] = [...initialNotifications];
let usersStore: User[] = [...initialUsers];

// Shared Gemini AI client initialized with server-side API key
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Utility: Check if two date ranges overlap
function doDatesOverlap(
  startA: string,
  endA: string,
  startB: string,
  endB: string
): boolean {
  const aStart = new Date(startA).getTime();
  const aEnd = new Date(endA).getTime();
  const bStart = new Date(startB).getTime();
  const bEnd = new Date(endB).getTime();
  return aStart < bEnd && aEnd > bStart;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // --- HOTEL INFO ENDPOINTS ---
  app.get('/api/hotel-info', (req, res) => {
    res.json(hotelInfoStore);
  });

  app.put('/api/hotel-info', (req, res) => {
    hotelInfoStore = { ...hotelInfoStore, ...req.body };
    res.json({ success: true, hotelInfo: hotelInfoStore });
  });

  // --- ROOMS ENDPOINTS ---
  app.get('/api/rooms', (req, res) => {
    const { category, minPrice, maxPrice, adults, checkIn, checkOut } = req.query;
    let filtered = [...roomsStore];

    if (category && category !== 'all') {
      filtered = filtered.filter((r) => r.category === category);
    }
    if (minPrice) {
      filtered = filtered.filter((r) => r.pricePerNight >= Number(minPrice));
    }
    if (maxPrice) {
      filtered = filtered.filter((r) => r.pricePerNight <= Number(maxPrice));
    }
    if (adults) {
      filtered = filtered.filter((r) => r.capacity.adults >= Number(adults));
    }

    // Availability filter if dates are provided
    if (checkIn && checkOut) {
      filtered = filtered.map((room) => {
        const activeBookings = bookingsStore.filter(
          (b) =>
            b.roomId === room.id &&
            (b.bookingStatus === 'confirmed' || b.bookingStatus === 'checked_in') &&
            doDatesOverlap(String(checkIn), String(checkOut), b.checkInDate, b.checkOutDate)
        );
        return {
          ...room,
          isAvailableForDates: activeBookings.length === 0 && room.status !== 'maintenance',
        };
      });
    }

    res.json(filtered);
  });

  app.get('/api/rooms/:id', (req, res) => {
    const room = roomsStore.find((r) => r.id === req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    res.json(room);
  });

  app.post('/api/rooms', (req, res) => {
    const newRoom: Room = {
      id: `room-${Date.now()}`,
      roomNumber: req.body.roomNumber || `${Math.floor(100 + Math.random() * 900)}`,
      title: req.body.title || 'New Luxury Room',
      category: req.body.category || 'Deluxe King Room',
      description: req.body.description || '',
      pricePerNight: Number(req.body.pricePerNight) || 8000,
      originalPrice: req.body.originalPrice ? Number(req.body.originalPrice) : undefined,
      capacity: req.body.capacity || { adults: 2, children: 1 },
      sizeSqFt: Number(req.body.sizeSqFt) || 450,
      bedType: req.body.bedType || 'King Bed',
      viewType: req.body.viewType || 'Resort Garden',
      floor: Number(req.body.floor) || 1,
      amenities: req.body.amenities || ['High-speed Wi-Fi', 'Smart TV', 'Air Conditioning'],
      images: req.body.images && req.body.images.length > 0 ? req.body.images : [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80',
      ],
      status: req.body.status || 'available',
      rating: 5.0,
      reviewsCount: 0,
    };
    roomsStore.unshift(newRoom);
    res.status(201).json(newRoom);
  });

  app.put('/api/rooms/:id', (req, res) => {
    const idx = roomsStore.findIndex((r) => r.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Room not found' });
    }
    roomsStore[idx] = { ...roomsStore[idx], ...req.body };
    res.json(roomsStore[idx]);
  });

  app.patch('/api/rooms/:id/status', (req, res) => {
    const { status } = req.body;
    const room = roomsStore.find((r) => r.id === req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    room.status = status;
    res.json({ success: true, room });
  });

  app.delete('/api/rooms/:id', (req, res) => {
    roomsStore = roomsStore.filter((r) => r.id !== req.params.id);
    res.json({ success: true });
  });

  // --- BOOKINGS ENDPOINTS ---
  app.get('/api/bookings', (req, res) => {
    const { userId, role, status } = req.query;
    let list = [...bookingsStore];

    if (role === 'customer' && userId) {
      list = list.filter((b) => b.userId === userId);
    }
    if (status && status !== 'all') {
      list = list.filter((b) => b.bookingStatus === status);
    }

    res.json(list);
  });

  // Create booking with date overlap verification
  app.post('/api/bookings', (req, res) => {
    const {
      roomId,
      checkInDate,
      checkOutDate,
      adults,
      children,
      guestInfo,
      addons = [],
      promoCode,
      paymentMethod = 'card',
      userId = 'user-cust-1',
      userRole = 'customer',
    } = req.body;

    const room = roomsStore.find((r) => r.id === roomId);
    if (!room) {
      return res.status(404).json({ error: 'Selected room does not exist' });
    }

    // Verify room availability across requested dates
    const overlapping = bookingsStore.filter(
      (b) =>
        b.roomId === roomId &&
        (b.bookingStatus === 'confirmed' || b.bookingStatus === 'checked_in') &&
        doDatesOverlap(checkInDate, checkOutDate, b.checkInDate, b.checkOutDate)
    );

    if (overlapping.length > 0) {
      return res.status(409).json({
        error: 'Room is already booked for the selected dates. Please choose another date range or room.',
      });
    }

    // Calculate nights
    const start = new Date(checkInDate).getTime();
    const end = new Date(checkOutDate).getTime();
    const diffDays = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));

    const basePrice = room.pricePerNight * diffDays;
    const addonsPrice = (addons || []).reduce(
      (acc: number, a: { price: number; selected: boolean }) =>
        acc + (a.selected ? a.price : 0),
      0
    );

    // Apply promo discount
    let discount = 0;
    if (promoCode === 'WELCOME20') discount = Math.round((basePrice + addonsPrice) * 0.2);
    else if (promoCode === 'ARISE10') discount = Math.round((basePrice + addonsPrice) * 0.1);
    else if (promoCode === 'LUXURY500') discount = 500;

    const taxableAmount = Math.max(0, basePrice + addonsPrice - discount);
    const taxes = Math.round(taxableAmount * (hotelInfoStore.taxRatePercent / 100));
    const totalAmount = taxableAmount + taxes;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const bookingReference = `ARISE-2026-${randomSuffix}`;

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      bookingReference,
      userId,
      userRole,
      roomId: room.id,
      roomNumber: room.roomNumber,
      roomTitle: room.title,
      roomCategory: room.category,
      roomImage: room.images[0] || '',
      checkInDate,
      checkOutDate,
      nights: diffDays,
      adults: Number(adults) || 2,
      children: Number(children) || 0,
      guestInfo: {
        fullName: guestInfo.fullName || 'Guest',
        email: guestInfo.email || '',
        phone: guestInfo.phone || '',
        idType: guestInfo.idType || 'Aadhaar',
        idNumber: guestInfo.idNumber || '',
        specialRequests: guestInfo.specialRequests || '',
      },
      addons: addons || [],
      basePrice,
      addonsPrice,
      taxes,
      discount,
      promoCode,
      totalAmount,
      paymentStatus: paymentMethod === 'pay_at_hotel' ? 'pending' : 'paid',
      paymentMethod,
      bookingStatus: 'confirmed',
      assignedKeyCard: `KEY-CARD-${room.roomNumber}`,
      createdAt: new Date().toISOString(),
    };

    bookingsStore.unshift(newBooking);

    // Add notification for customer and receptionist
    notificationsStore.unshift({
      id: `notif-${Date.now()}`,
      userId,
      targetRole: 'customer',
      title: `Booking Confirmed: ${room.title}`,
      message: `Your reservation ${bookingReference} has been confirmed for ${checkInDate} to ${checkOutDate}.`,
      type: 'booking',
      read: false,
      timestamp: new Date().toISOString(),
      referenceId: newBooking.id,
    });

    res.status(201).json(newBooking);
  });

  // Cancel booking with policy calculation
  app.post('/api/bookings/:id/cancel', (req, res) => {
    const { reason = 'Guest requested cancellation' } = req.body;
    const booking = bookingsStore.find((b) => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.bookingStatus === 'cancelled') {
      return res.status(400).json({ error: 'Booking is already cancelled' });
    }

    if (booking.bookingStatus === 'checked_in' || booking.bookingStatus === 'checked_out') {
      return res.status(400).json({ error: 'Cannot cancel an in-progress or completed stay' });
    }

    // Calculate hours until check-in
    const checkInTime = new Date(`${booking.checkInDate}T14:00:00`).getTime();
    const now = Date.now();
    const hoursUntilCheckIn = (checkInTime - now) / (1000 * 60 * 60);

    let refundPercentage = 0;
    let refundAmount = 0;

    if (hoursUntilCheckIn >= hotelInfoStore.cancellationFreeHours) {
      // 100% full refund
      refundPercentage = 100;
      refundAmount = booking.totalAmount;
    } else if (hoursUntilCheckIn >= hotelInfoStore.cancellationPartialHours) {
      // Partial refund (e.g. 50%)
      refundPercentage = hotelInfoStore.cancellationPartialRefundPercent;
      refundAmount = Math.round(booking.totalAmount * (refundPercentage / 100));
    } else {
      // Non-refundable
      refundPercentage = 0;
      refundAmount = 0;
    }

    const cancellationInfo: CancellationInfo = {
      reason,
      requestedAt: new Date().toISOString(),
      processedAt: new Date().toISOString(),
      refundPercentage,
      refundAmount,
      refundStatus: refundAmount > 0 ? 'refunded' : 'none',
      refundTransactionId: refundAmount > 0 ? `REF-TXN-${Math.floor(100000 + Math.random() * 900000)}` : undefined,
      processedBy: 'Automated Billing Gateway',
    };

    booking.bookingStatus = 'cancelled';
    booking.paymentStatus = refundAmount === booking.totalAmount ? 'refunded' : (refundAmount > 0 ? 'partially_refunded' : booking.paymentStatus);
    booking.cancellation = cancellationInfo;

    // Trigger refund notification
    notificationsStore.unshift({
      id: `notif-${Date.now()}`,
      userId: booking.userId,
      targetRole: 'customer',
      title: `Booking Cancelled: ${booking.bookingReference}`,
      message: refundAmount > 0
        ? `Cancellation confirmed. Refund of ₹${refundAmount.toLocaleString('en-IN')} (${refundPercentage}%) has been credited back.`
        : `Booking cancelled as per hotel cancellation policy (non-refundable window).`,
      type: 'refund',
      read: false,
      timestamp: new Date().toISOString(),
      referenceId: booking.id,
    });

    res.json({ success: true, booking, cancellation: cancellationInfo });
  });

  // Check-In Guest endpoint
  app.post('/api/bookings/:id/check-in', (req, res) => {
    const { keyCardNumber, receptionistNotes, assignedRoomNumber } = req.body;
    const booking = bookingsStore.find((b) => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    booking.bookingStatus = 'checked_in';
    booking.checkedInAt = new Date().toISOString();
    if (keyCardNumber) booking.assignedKeyCard = keyCardNumber;
    if (receptionistNotes) booking.receptionistNotes = receptionistNotes;
    if (assignedRoomNumber) booking.roomNumber = assignedRoomNumber;

    // Update Room status to occupied
    const room = roomsStore.find((r) => r.id === booking.roomId);
    if (room) {
      room.status = 'occupied';
    }

    notificationsStore.unshift({
      id: `notif-${Date.now()}`,
      userId: booking.userId,
      targetRole: 'customer',
      title: `Checked In: Welcome to Room ${booking.roomNumber}!`,
      message: `You are officially checked in. Key card ${booking.assignedKeyCard || 'issued'} is active. Enjoy your stay!`,
      type: 'checkin',
      read: false,
      timestamp: new Date().toISOString(),
      referenceId: booking.id,
    });

    res.json({ success: true, booking });
  });

  // Check-Out Guest endpoint
  app.post('/api/bookings/:id/check-out', (req, res) => {
    const booking = bookingsStore.find((b) => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    booking.bookingStatus = 'checked_out';
    booking.checkedOutAt = new Date().toISOString();

    // Mark room as needing cleaning
    const room = roomsStore.find((r) => r.id === booking.roomId);
    if (room) {
      room.status = 'dirty';
    }

    notificationsStore.unshift({
      id: `notif-${Date.now()}`,
      userId: booking.userId,
      targetRole: 'customer',
      title: `Checked Out: Thank You for Staying with Us!`,
      message: `We hope you enjoyed your stay at ARISE. Please share your valuable review with us.`,
      type: 'checkout',
      read: false,
      timestamp: new Date().toISOString(),
      referenceId: booking.id,
    });

    res.json({ success: true, booking });
  });

  // --- STATS ENDPOINT FOR ADMIN & RECEPTIONIST ---
  app.get('/api/stats', (req, res) => {
    const totalRooms = roomsStore.length;
    const occupiedRooms = roomsStore.filter((r) => r.status === 'occupied').length;
    const availableRooms = roomsStore.filter((r) => r.status === 'available').length;
    const maintenanceRooms = roomsStore.filter((r) => r.status === 'maintenance' || r.status === 'dirty').length;
    const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

    const todayStr = '2026-08-23';
    const todayArrivals = bookingsStore.filter(
      (b) => b.checkInDate === todayStr && b.bookingStatus === 'confirmed'
    ).length;
    const todayDepartures = bookingsStore.filter(
      (b) => b.checkOutDate === todayStr && b.bookingStatus === 'checked_in'
    ).length;

    const totalRevenue = bookingsStore
      .filter((b) => b.bookingStatus !== 'cancelled')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const cancellationsCount = bookingsStore.filter((b) => b.bookingStatus === 'cancelled').length;
    const cancellationRate = bookingsStore.length > 0 ? Math.round((cancellationsCount / bookingsStore.length) * 100) : 0;

    const stats: HotelStats = {
      totalRooms,
      occupiedRooms,
      availableRooms,
      maintenanceRooms,
      occupancyRate,
      totalBookings: bookingsStore.length,
      todayArrivals,
      todayDepartures,
      totalRevenue,
      monthlyRevenue: [
        { month: 'Apr', revenue: 420000, bookings: 28 },
        { month: 'May', revenue: 580000, bookings: 39 },
        { month: 'Jun', revenue: 710000, bookings: 46 },
        { month: 'Jul', revenue: 890000, bookings: 58 },
        { month: 'Aug', revenue: 945000, bookings: 62 },
      ],
      cancellationsCount,
      cancellationRate,
      averageRating: 4.9,
      recentActivities: [
        { id: 'act-1', action: 'Guest checked into Room 101 (Deluxe King)', time: '14:15 Today', type: 'checkin' },
        { id: 'act-2', action: 'New Booking ARISE-2026-8942 for Ocean Villa', time: '10:30 Today', type: 'booking' },
        { id: 'act-3', action: 'Room 103 marked for sanitization & cleaning', time: '09:00 Today', type: 'room' },
      ],
    };

    res.json(stats);
  });

  // --- FEEDBACK ENDPOINTS ---
  app.get('/api/feedback', (req, res) => {
    res.json(feedbackStore);
  });

  app.post('/api/feedback', (req, res) => {
    const { guestName, guestEmail, rating, title, comment, category, roomCategory, userId, bookingId } = req.body;
    const newFb: Feedback = {
      id: `fb-${Date.now()}`,
      bookingId,
      userId,
      guestName: guestName || 'Valued Guest',
      guestEmail: guestEmail || '',
      rating: Number(rating) || 5,
      title: title || 'Pleasant Stay',
      comment: comment || '',
      category: category || 'overall',
      roomCategory: roomCategory || 'Deluxe King Room',
      createdAt: new Date().toISOString().split('T')[0],
      status: 'published',
    };
    feedbackStore.unshift(newFb);
    res.status(201).json(newFb);
  });

  app.put('/api/feedback/:id/reply', (req, res) => {
    const { adminReply } = req.body;
    const fb = feedbackStore.find((f) => f.id === req.params.id);
    if (!fb) return res.status(404).json({ error: 'Feedback not found' });
    fb.adminReply = adminReply;
    fb.repliedAt = new Date().toISOString().split('T')[0];
    res.json({ success: true, feedback: fb });
  });

  // --- NOTIFICATIONS ENDPOINTS ---
  app.get('/api/notifications', (req, res) => {
    const { role, userId } = req.query;
    let list = [...notificationsStore];
    if (role === 'customer' && userId) {
      list = list.filter((n) => n.userId === userId || n.targetRole === 'customer' || n.targetRole === 'all');
    } else if (role === 'receptionist') {
      list = list.filter((n) => n.targetRole === 'receptionist' || n.targetRole === 'all');
    }
    res.json(list);
  });

  app.patch('/api/notifications/:id/read', (req, res) => {
    const notif = notificationsStore.find((n) => n.id === req.params.id);
    if (notif) notif.read = true;
    res.json({ success: true });
  });

  // --- USERS ENDPOINTS ---
  app.get('/api/users', (req, res) => {
    res.json(usersStore);
  });

  app.post('/api/users', (req, res) => {
    const { name, email, phone, role } = req.body;
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name || 'Staff Member',
      email: email || '',
      phone: phone || '',
      role: role || 'customer',
      joinedDate: new Date().toISOString().split('T')[0],
    };
    usersStore.push(newUser);
    res.status(201).json(newUser);
  });

  // --- AI HOTEL CONCIERGE CHAT ENDPOINT ---
  app.post('/api/chat', async (req, res) => {
    const { message, language = 'en', history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message text is required' });
    }

    const hotelContext = `
You are the official, elite AI Concierge for "ARISE Grand Luxury Resort & Hotels".
Hotel Details:
- Address: 42 Palm Serenade Boulevard, Oceanfront Coastway, Bengaluru / Coastal Oasis, Karnataka, India
- Phone: +91 80 4968 2000, Email: reservations@arise-grandluxury.com
- Check-in Time: 2:00 PM (14:00) | Check-out Time: 11:00 AM (11:00)
- Room Categories: Deluxe King Room (₹8,500/night), Ocean View Villa with private plunge pool (₹16,500/night), Executive Club Suite (₹12,000/night), Presidential Luxury Suite (₹32,000/night), Garden Cottage (₹9,800/night), Family Suite (₹18,500/night).
- Facilities & Amenities: 24/7 Infinity Sunset Pool, Ananda Ayurvedic & Thalasso Spa, The Saffron Spice fine dining (6:30 AM - 11 PM), Azure Horizon Sky Lounge, 24/7 Technogym Fitness Center, Private Beach Club with cabanas, Executive Heliport, High-speed Wi-Fi 6, Airport luxury EV transfer.
- Cancellation Policy: 100% full refund if cancelled 48+ hours before check-in. 50% refund if cancelled 24 to 48 hours before check-in. Non-refundable within 24 hours of check-in.
- Breakfast: Complimentary buffet breakfast served from 6:30 AM to 10:30 AM at 'The Saffron Spice'.
- Pets: Pet-friendly private garden cottages upon advance notification.
- Language Instruction: Respond in the language preferred by the user. If the user writes in English, reply in English. If Kannada, reply in beautiful Kannada. If Tamil, reply in Tamil. If Hindi, reply in Hindi.
- Tone: Extremely warm, polite, refined, luxurious, and helpful.
- Accuracy Rule: Never invent false policies or claim to perform bookings unless using the app's booking flow. Direct users to the 'Rooms' tab to make reservations.
`;

    try {
      const ai = getGeminiClient();
      if (ai) {
        const chat = ai.chats.create({
          model: 'gemini-3.7-flash',
          config: {
            systemInstruction: hotelContext,
          },
        });

        // Add history context if present
        const response = await chat.sendMessage({ message });
        const replyText = response.text || 'Welcome to ARISE Grand Luxury Resort! How may I assist your stay today?';

        return res.json({
          reply: replyText,
          suggestions: [
            'What are your room rates?',
            'What time is breakfast served?',
            'What is the cancellation policy?',
            'Tell me about Ananda Ayurvedic Spa',
          ],
        });
      }
    } catch (err: any) {
      console.warn('Gemini API call error, using smart fallback response:', err?.message);
    }

    // Fallback response engine if API key is not configured or offline
    const query = message.toLowerCase();
    let fallbackReply = `Welcome to ARISE Grand Luxury Resort & Hotels! I am your dedicated AI Concierge. We offer luxury oceanfront suites, Ayurvedic wellness spa, infinity pool, and fine dining at The Saffron Spice. Check-in is at 2:00 PM and Check-out is at 11:00 AM. Free cancellation is available up to 48 hours before check-in. How can I assist you with your booking today?`;

    if (query.includes('breakfast') || query.includes('food') || query.includes('dining') || query.includes('restaurant')) {
      fallbackReply = `Complimentary gourmet breakfast is served daily from 6:30 AM to 10:30 AM at 'The Saffron Spice'. We also feature 'Azure Horizon Sky Lounge' for sunset cocktails and 24-hour in-room private dining.`;
    } else if (query.includes('check-in') || query.includes('check in') || query.includes('check out') || query.includes('time')) {
      fallbackReply = `Standard Check-In time is 2:00 PM (14:00) and Check-Out is 11:00 AM (11:00). Early check-in or late checkout can be requested through our front desk receptionist subject to suite availability.`;
    } else if (query.includes('cancel') || query.includes('refund') || query.includes('policy')) {
      fallbackReply = `Our Cancellation Policy is transparent and guest-friendly:\n• 100% Full Refund: If cancelled 48 hours or more prior to check-in.\n• 50% Refund: If cancelled between 24 and 48 hours prior to check-in.\n• Non-refundable: If cancelled within 24 hours of check-in.`;
    } else if (query.includes('room') || query.includes('price') || query.includes('rate') || query.includes('cost')) {
      fallbackReply = `Our suites range from ₹8,500/night for our Deluxe King Pool Suite to ₹16,500/night for the Ocean Horizon Private Villa and ₹32,000/night for the Presidential Luxury Suite. You can browse high-definition photos and check live availability directly in the 'Rooms' tab!`;
    } else if (query.includes('spa') || query.includes('massage') || query.includes('wellness')) {
      fallbackReply = `The Ananda Ayurvedic & Thalasso Spa is open daily from 8:00 AM to 9:00 PM. Popular signature therapies include the Royal Abhyanga Massage (90 mins, ₹4,500) and Himalayan Hot Stone Rejuvenation (75 mins, ₹4,200).`;
    } else if (query.includes('pool') || query.includes('beach') || query.includes('gym')) {
      fallbackReply = `Our heated Infinity Sunset Pool is open 24/7 with lifeguard attendance from 6 AM to 8 PM. We also offer private beach cabana butler service and a 24/7 Technogym fitness center.`;
    } else if (language === 'kn' || query.includes('ಕನ್ನಡ') || query.includes('ಹೋಟೆಲ್')) {
      fallbackReply = `ಅರೈಸ್ ಗ್ರ್ಯಾಂಡ್ ಐಷಾರಾಮಿ ರೆಸಾರ್ಟ್‌ಗೆ ಸುಸ್ವಾಗತ! ನಮ್ಮಲ್ಲಿ ಅದ್ಭುತ ಸಮುದ್ರ ತೀರದ ಕೊಠಡಿಗಳು, ಆಯುರ್ವೇದ ಸ್ಪಾ ಮತ್ತು 24 ಗಂಟೆಗಳ ಈಜುಗೊಳ ಸೌಲಭ್ಯವಿದೆ. ಚೆಕ್-ಇನ್ ಮಧ್ಯಾಹ್ನ 2:00 ಗಂಟೆಗೆ ಹಾಗೂ ಚೆಕ್-ಔಟ್ ಬೆಳಿಗ್ಗೆ 11:00 ಗಂಟೆಗೆ. ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?`;
    } else if (language === 'ta' || query.includes('தமிழ்')) {
      fallbackReply = `அரைஸ் கிராண்ட் லக்ஷரி ரிசார்ட்டிற்கு நல்வரவு! எங்கள் ஹோட்டலில் சொகுசு அறைகள், ஆயுர்வேத ஸ்பா மற்றும் சிறந்த உணவக வசதிகள் உள்ளன. செக்-இன் மதியம் 2:00 மணி, செக்-அவுட் காலை 11:00 மணி. நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?`;
    } else if (language === 'hi' || query.includes('नमस्ते') || query.includes('कमरे')) {
      fallbackReply = `अराइज ग्रैंड लक्ज़री रिज़ॉर्ट में आपका स्वागत है! हमारे पास शानदार ओशन व्यू विला, आयुर्वेदिक स्पा और वर्ल्ड-क्लास डाइनिंग है। चेक-इन दोपहर 2:00 बजे और चेक-आउट सुबह 11:00 बजे है। मैं आपकी क्या मदद कर सकता हूँ?`;
    }

    res.json({
      reply: fallbackReply,
      suggestions: [
        'What are your room rates?',
        'What time is breakfast served?',
        'What is the cancellation policy?',
        'Tell me about Ananda Ayurvedic Spa',
      ],
    });
  });

  // --- VITE MIDDLEWARE (Development vs Production) ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARISE Hotel Server running on http://localhost:${PORT}`);
  });
}

startServer();
