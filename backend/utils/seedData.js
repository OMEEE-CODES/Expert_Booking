const Expert = require('../models/Expert');

// Generate time slots from 9 AM to 5 PM
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour < 17; hour++) {
    slots.push(`${hour}:00 ${hour < 12 ? 'AM' : 'PM'}`);
    slots.push(`${hour}:30 ${hour < 12 ? 'AM' : 'PM'}`);
  }
  return slots.map(time => ({ time, isBooked: false }));
};

// Generate availability for next 7 days
const generateAvailability = () => {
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
};

const sampleExperts = [
  {
    name: 'Dr. Sarah Johnson',
    category: 'Career Counseling',
    experience: 8,
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/women/1.jpg',
    bio: 'Experienced career counselor helping professionals achieve their career goals.'
  },
  {
    name: 'Michael Chen',
    category: 'Tech Mentorship',
    experience: 12,
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/2.jpg',
    bio: 'Senior Software Engineer with expertise in full-stack development.'
  },
  {
    name: 'Emily Davis',
    category: 'Business Strategy',
    experience: 10,
    rating: 4.7,
    image: 'https://randomuser.me/api/portraits/women/3.jpg',
    bio: 'Business consultant specializing in startup growth and strategy.'
  },
  {
    name: 'Dr. James Wilson',
    category: 'Academic Guidance',
    experience: 15,
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/4.jpg',
    bio: 'Academic advisor helping students with college admissions and career planning.'
  },
  {
    name: 'Lisa Anderson',
    category: 'Design Mentorship',
    experience: 6,
    rating: 4.6,
    image: 'https://randomuser.me/api/portraits/women/5.jpg',
    bio: 'UI/UX designer passionate about helping aspiring designers.'
  },
  {
    name: 'Robert Taylor',
    category: 'Finance Advisory',
    experience: 9,
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/men/6.jpg',
    bio: 'Financial advisor helping individuals and businesses with investment strategies.'
  }
];

const seedExperts = async () => {
  try {
    // Check if experts already exist
    const existingCount = await Expert.countDocuments();
    if (existingCount > 0) {
      console.log('Experts already seeded');
      return;
    }

    const expertsWithAvailability = sampleExperts.map(expert => ({
      ...expert,
      availability: generateAvailability()
    }));

    await Expert.insertMany(expertsWithAvailability);
    console.log('Sample experts created successfully');
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

module.exports = seedExperts;
