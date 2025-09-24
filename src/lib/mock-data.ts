import type { Event, User, Invitation } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  if (!img) {
    // Fallback to a default if not found, to prevent crashes
    return { imageUrl: 'https://picsum.photos/seed/default/600/400', imageHint: 'placeholder' };
  }
  return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const mockUsers: User[] = [
  { id: 'user-1', name: 'Alex Johnson', email: 'alex@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-1' },
  { id: 'user-2', name: 'Maria Garcia', email: 'maria@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-2' },
  { id: 'user-3', name: 'Chen Wei', email: 'chen@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-3' },
  { id: 'user-4', name: 'Fatima Al-Fassi', email: 'fatima@example.com', avatarUrl: 'https://i.pravatar.cc/150?u=user-4' },
];

export const mockEvents: Event[] = [
  {
    id: 'event-1',
    name: 'InnovateTech 2024',
    description: 'The premier conference for technology enthusiasts and professionals. Join us for three days of inspiring keynotes, hands-on workshops, and networking opportunities with industry leaders. Discover the latest trends in AI, blockchain, and cloud computing.',
    date: '2024-10-15',
    time: '09:00 AM',
    location: 'San Francisco, CA',
    privacy: 'public',
    category: 'technology',
    status: 'active',
    organizer: mockUsers[0],
    attendees: [mockUsers[1], mockUsers[2]],
    ...findImage('tech-conference'),
  },
  {
    id: 'event-2',
    name: 'Summer Soundwave Festival',
    description: 'An unforgettable weekend of live music, art installations, and gourmet food trucks. Featuring a diverse lineup of artists from rock to electronic, there\'s something for every music lover. Camp under the stars and make memories that will last a lifetime.',
    date: '2024-08-22',
    time: '12:00 PM',
    location: 'Austin, TX',
    privacy: 'public',
    category: 'music',
    status: 'active',
    organizer: mockUsers[1],
    attendees: [mockUsers[0], mockUsers[3]],
    ...findImage('music-festival'),
  },
  {
    id: 'event-3',
    name: 'Startup Pitch Night',
    description: 'An exclusive event for entrepreneurs and investors. Watch as the brightest new startups pitch their ideas to a panel of venture capitalists. Network with potential co-founders, mentors, and investors. Your next big opportunity starts here.',
    date: '2024-09-05',
    time: '06:00 PM',
    location: 'New York, NY',
    privacy: 'private',
    category: 'business',
    status: 'active',
    organizer: mockUsers[2],
    attendees: [mockUsers[0]],
    ...findImage('business-networking'),
  },
  {
    id: 'event-4',
    name: 'Art & Soul Exhibition',
    description: 'A curated exhibition of contemporary art from emerging local artists. Explore powerful paintings, intricate sculptures, and thought-provoking photography. Meet the artists and gain insight into their creative process.',
    date: '2024-09-20',
    time: '11:00 AM',
    location: 'Paris, France',
    privacy: 'public',
    category: 'art',
    status: 'active',
    organizer: mockUsers[3],
    attendees: [],
    ...findImage('art-exhibition'),
  },
  {
    id: 'event-5',
    name: 'City Championship Finals',
    description: 'The final match of the city\'s biggest soccer tournament. Feel the electric atmosphere as the top two teams battle for the championship title. A perfect outing for families and sports fans alike.',
    date: '2023-11-18',
    time: '07:00 PM',
    location: 'London, UK',
    privacy: 'public',
    category: 'sports',
    status: 'past',
    organizer: mockUsers[0],
    attendees: [mockUsers[1], mockUsers[2], mockUsers[3]],
    ...findImage('sports-match'),
  },
  {
    id: 'event-6',
    name: 'AI for Good Workshop',
    description: 'A hands-on workshop on leveraging artificial intelligence for social impact. This is an internal workshop for the tech team to explore new project ideas.',
    date: '2024-12-01',
    time: '10:00 AM',
    location: 'San Francisco, CA',
    privacy: 'private',
    category: 'technology',
    status: 'active',
    organizer: mockUsers[0],
    attendees: [],
    ...findImage('community-workshop'),
  },
];

export const mockInvitations: Invitation[] = [
  {
    id: 'inv-1',
    event: mockEvents[2],
    user: mockUsers[0],
    status: 'pending',
  },
  {
    id: 'inv-2',
    event: mockEvents[5],
    user: mockUsers[1],
    status: 'confirmed',
  },
  {
    id: 'inv-3',
    event: mockEvents[2],
    user: mockUsers[3],
    status: 'rejected',
  },
];
