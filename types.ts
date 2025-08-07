
export type RoomCategory = 'VIP' | 'ELEGANCY' | 'LEGACY' | 'SILVER' | 'BASIC';

export interface User {
  id: number;
  name: string;
  age: number;
  bio: string;
  image: string;
  likedBy: number[]; // Array of user IDs who liked this user
  isOnline?: boolean;
  category: RoomCategory;
  isPremium: boolean;
  country: string;
}

export interface Message {
  id: string;
  senderId: number;
  text: string;
  timestamp: Date;
}

export interface Match {
  id: string;
  userIds: [number, number];
  messages: Message[];
  timestamp: Date;
}