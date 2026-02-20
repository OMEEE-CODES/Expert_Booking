// In-memory storage for testing without MongoDB
const mockExperts = [
  {
    _id: '1',
    name: 'Dr. Sarah Johnson',
    category: 'Career Counseling',
    experience: 8,
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
    bio: 'Experienced career counselor helping professionals achieve their career goals.',
    availability: generateAvailability()
  },
  {
    _id: '2',
    name: 'Michael Chen',
    category: 'Tech Mentorship',
    experience: 12,
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    bio: 'Senior Software Engineer with expertise in full-stack development.',
    availability: generateAvailability()
  },
  {
    _id: '3',
    name: 'Emily Davis',
    category: 'Business Strategy',
    experience: 10,
    rating: 4.7,
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
    bio: 'Business consultant specializing in startup growth and strategy.',
    availability: generateAvailability()
  },
  {
    _id: '4',
    name: 'Dr. James Wilson',
    category: 'Academic Guidance',
    experience: 15,
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
    bio: 'Academic advisor helping students with college admissions and career planning.',
    availability: generateAvailability()
  },
  {
    _id: '5',
    name: 'Lisa Anderson',
    category: 'Design Mentorship',
    experience: 6,
    rating: 4.6,
    image: 'https://randomuser.me/api/portraits/women/5.jpg',
    bio: 'UI/UX designer passionate about helping aspiring designers.',
    availability: generateAvailability()
  },
  {
    _id: '6',
    name: 'Robert Taylor',
    category: 'Finance Advisory',
    experience: 9,
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/men/6.jpg',
    bio: 'Financial advisor helping individuals and businesses with investment strategies.',
    availability: generateAvailability()
  }
];

let mockBookings = [];
let bookingIdCounter = 1;

function generateTimeSlots() {
  const slots = [];
  for (let hour = 9; hour < 17; hour++) {
    const ampm = hour < 12 ? 'AM' : 'PM';
    const displayHour = hour <= 12 ? hour : hour - 12;
    slots.push(`${displayHour}:00 ${ampm}`);
    slots.push(`${displayHour}:30 ${ampm}`);
  }
  return slots.map(time => ({ time, isBooked: false }));
}

function generateAvailability() {
  const availability = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    availability.push({
      date: dateStr,
      slots: generateTimeSlots()
    });
  }
  
  return availability;
}

// Helper functions for mock data
const mockDB = {
  getExperts: (page = 1, limit = 10, search = '', category = '') => {
    let result = [...mockExperts];
    
    if (search) {
      result = result.filter(e => 
        e.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (category) {
      result = result.filter(e => e.category === category);
    }
    
    const total = result.length;
    const start = (page - 1) * limit;
    const paginated = result.slice(start, start + limit);
    
    return {
      experts: paginated,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalExperts: total
      }
    };
  },
  
  getExpertById: (id) => {
    const expert = mockExperts.find(e => e._id === id);
    if (!expert) return null;
    
    // Update slots based on bookings
    const expertWithSlots = JSON.parse(JSON.stringify(expert));
    expertWithSlots.availability.forEach(day => {
      day.slots.forEach(slot => {
        const isBooked = mockBookings.some(
          b => b.expert === id && b.date === day.date && b.timeSlot === slot.time
        );
        slot.isBooked = isBooked;
      });
    });
    
    return expertWithSlots;
  },
  
  getCategories: () => [...new Set(mockExperts.map(e => e.category))],
  
  createBooking: (data) => {
    // Check for double booking
    const existing = mockBookings.find(
      b => b.expert === data.expertId && b.date === data.date && b.timeSlot === data.timeSlot
    );
    
    if (existing) {
      throw new Error('Slot already booked');
    }
    
    const booking = {
      _id: String(bookingIdCounter++),
      expert: data.expertId,
      userName: data.userName,
      userEmail: data.userEmail,
      userPhone: data.userPhone,
      date: data.date,
      timeSlot: data.timeSlot,
      notes: data.notes || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    
    mockBookings.push(booking);
    return booking;
  },
  
  getBookingsByEmail: (email) => {
    return mockBookings
      .filter(b => b.userEmail === email)
      .map(b => ({
        ...b,
        expert: mockExperts.find(e => e._id === b.expert) || { name: 'Unknown' }
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};

module.exports = mockDB;
