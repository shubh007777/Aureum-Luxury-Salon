export interface Service {
  id: string;
  name: string;
  category: 'Hair' | 'Skin' | 'Spa' | 'Grooming' | 'Beauty' | 'Nails' | 'Yoga' | 'Studio';
  price: string;
  description: string;
  duration: string;
  imageUrl: string;
}

export const SERVICES: Service[] = [
  {
    id: 'h1',
    name: 'Executive Haircut',
    category: 'Hair',
    price: '₹2,500',
    duration: '45 mins',
    description: 'A precision cut tailored to your face shape and personal style, including a scalp massage.',
    imageUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'h2',
    name: 'Hair Colouring (Artisanal)',
    category: 'Hair',
    price: '₹5,000+',
    duration: '120 mins',
    description: 'Bespoke color consultation and application using premium, organic dyes for a radiant finish.',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'h3',
    name: 'Advanced Hair Treatments',
    category: 'Hair',
    price: '₹4,500+',
    duration: '60 mins',
    description: 'Intensive repair and hydration therapies for damaged or fatigued hair strands.',
    imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'h4',
    name: 'Luxury Hair Extensions',
    category: 'Hair',
    price: '₹15,000+',
    duration: '180 mins',
    description: 'Premium quality ethical extensions for volume, length, and seamless integration.',
    imageUrl: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'h5',
    name: 'Couture Hairstyling',
    category: 'Hair',
    price: '₹3,500',
    duration: '60 mins',
    description: 'Exquisite styling for events or daily elegance, using high-end setting products.',
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'b1',
    name: 'Beauty Salon Ritual',
    category: 'Beauty',
    price: '₹4,000',
    duration: '75 mins',
    description: 'A comprehensive beauty package including light makeup and skin prep.',
    imageUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'b2',
    name: 'Hair & Beauty Fusion',
    category: 'Beauty',
    price: '₹7,500',
    duration: '150 mins',
    description: 'The ultimate transformation combining master hair styling and full makeup artistry.',
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'st1',
    name: 'Hair Studio Private Session',
    category: 'Studio',
    price: '₹12,000',
    duration: '120 mins',
    description: 'Exclusive use of our private studio for a completely personalized grooming experience.',
    imageUrl: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'y1',
    name: 'Hair Yoga Therapy',
    category: 'Yoga',
    price: '₹2,000',
    duration: '45 mins',
    description: 'A meditative scalp massage and breathing ceremony to promote hair health and inner calm.',
    imageUrl: 'https://images.unsplash.com/photo-1516238840914-94dfc0c873ae?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'n1',
    name: 'Bespoke Nail Art',
    category: 'Nails',
    price: '₹3,000+',
    duration: '75 mins',
    description: 'Custom hand-painted designs and luxury embellishments for your fingertips.',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'n2',
    name: 'Signature Nail Care',
    category: 'Nails',
    price: '₹1,500',
    duration: '45 mins',
    description: 'Complete nail health treatment including cuticle care and premium organic polish.',
    imageUrl: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 's1',
    name: 'Royal Facial',
    category: 'Skin',
    price: '₹4,500',
    duration: '60 mins',
    description: 'Deep cleansing, exfoliation, and hydration using 24k gold infused serums.',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'p1',
    name: 'Hot Stone Therapy',
    category: 'Spa',
    price: '₹6,500',
    duration: '90 mins',
    description: 'Melt away tension with heated basalt stones and aromatic oils.',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'g1',
    name: 'Classic Straight Razor Shave',
    category: 'Grooming',
    price: '₹1,200',
    duration: '30 mins',
    description: 'Traditional hot towel shave with precision finish and post-shave balm.',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
  }
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Julian Thorne',
    role: 'Master Stylist',
    bio: 'With over 15 years in luxury hair design, Julian specializes in sculptural cuts.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 't2',
    name: 'Elena Vance',
    role: 'Lead Esthetician',
    bio: 'Elena is a pioneer in regenerative skin therapies and clinical facials.',
    imageUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 't3',
    name: 'Marcus Gray',
    role: 'Spa Director',
    bio: 'Marcus curates immersive wellness experiences that blend ancient and modern techniques.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Alexander Rossi',
    text: 'The most refined salon experience I\'ve had. The attention to detail is unmatched.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sophia Laurent',
    text: 'Aureum is my sanctuary. The gold facial left my skin glowing for days.',
    rating: 5,
  },
  {
    id: 3,
    name: 'James Sterling',
    text: 'Superb service and atmosphere. Truly a five-star grooming destination.',
    rating: 5,
  }
];
