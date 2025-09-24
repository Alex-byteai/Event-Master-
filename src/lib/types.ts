export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type Event = {
  id: string;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  privacy: 'public' | 'private';
  category: string;
  status: 'active' | 'past' | 'cancelled';
  organizer: User;
  attendees: User[];
  imageUrl: string;
  imageHint: string;
};

export type Invitation = {
  id: string;
  event: Event;
  user: User;
  status: 'pending' | 'confirmed' | 'rejected';
};
