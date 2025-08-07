
import { User, RoomCategory } from '../types';

const FIRST_NAMES = [
  'Sophia', 'Liam', 'Olivia', 'Noah', 'Emma', 'Oliver', 'Ava', 'Elijah', 'Isabella', 'William',
  'Mia', 'James', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas', 'Harper', 'Henry', 'Evelyn', 'Alexander',
  'Abigail', 'Michael', 'Emily', 'Ethan', 'Elizabeth', 'Daniel', 'Mila', 'Matthew', 'Ella', 'Aiden',
  'Avery', 'Joseph', 'Sofia', 'Jackson', 'Camila', 'Samuel', 'Aria', 'Sebastian', 'Scarlett', 'David',
  'Victoria', 'Carter', 'Madison', 'Wyatt', 'Luna', 'Jayden', 'Grace', 'John', 'Chloe', 'Owen',
  'Penelope', 'Dylan', 'Layla', 'Luke', 'Riley', 'Gabriel', 'Zoey', 'Anthony', 'Nora', 'Isaac',
  'Lily', 'Grayson', 'Eleanor', 'Jack', 'Hannah', 'Julian', 'Lillian', 'Levi', 'Addison', 'Christopher',
  'Aubrey', 'Joshua', 'Ellie', 'Andrew', 'Stella', 'Lincoln', 'Natalie', 'Mateo', 'Zoe', 'Ryan',
  'Leah', 'Jaxon', 'Hazel', 'Nathan', 'Violet', 'Aaron', 'Aurora', 'Isaiah', 'Savannah', 'Thomas',
  'Audrey', 'Charles', 'Brooklyn', 'Caleb', 'Bella', 'Josiah', 'Claire', 'Christian', 'Skylar', 'Hunter'
];

const COUNTRIES = [
  'USA', 'Canada', 'UK', 'Australia', 'Germany', 'France', 'Japan', 'Brazil', 'India', 'South Africa',
  'Mexico', 'Spain', 'Italy', 'China', 'Russia', 'Argentina', 'South Korea', 'Netherlands', 'Sweden', 'Switzerland'
];

const BIO_TEMPLATES = [
  "Lover of adventure and spontaneous road trips. Let's get lost somewhere beautiful.",
  "Fluent in sarcasm and movie quotes. Looking for my player two.",
  "Professional over-thinker and aspiring dog owner. My camera roll is 90% food pics.",
  "Just trying to find someone who will look at me the way I look at pizza.",
  "I'm not saying I'm Batman, but have you ever seen me and Batman in the same room?",
  "Seeking a partner for crime (mostly just sneaking snacks into the movies).",
  "My hobbies include starting new hobbies and then never finishing them. Currently into pottery.",
  "If you can't handle me at my 'just woke up', you don't deserve me at my 'two cups of coffee in'.",
  "I can probably beat you at Mario Kart. Challenge me, I dare you.",
  "World traveler with a knack for getting lost. Looking for a co-pilot.",
  "Bookworm, tea enthusiast, and serial plant killer (I'm trying my best!).",
  "They say love finds you when you're not looking. I've been staring at the ceiling for hours.",
  "My love language is sharing memes and complaining about traffic.",
  "I make a mean guacamole. That should be enough, right?",
  "An engineer who enjoys hiking, board games, and explaining things no one asked about."
];

const ROOM_CATEGORIES: RoomCategory[] = ['BASIC', 'SILVER', 'VIP', 'ELEGANCY', 'LEGACY'];

const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

export const generateUsers = (count: number, startingId: number): User[] => {
    const users: User[] = [];
    for (let i = 0; i < count; i++) {
        const id = startingId + i;
        const name = getRandomElement(FIRST_NAMES);
        const age = Math.floor(Math.random() * (45 - 18 + 1)) + 18;
        const country = getRandomElement(COUNTRIES);
        const bio = getRandomElement(BIO_TEMPLATES);
        const category = getRandomElement(ROOM_CATEGORIES);
        
        users.push({
            id,
            name,
            age,
            bio,
            country,
            category,
            image: `https://picsum.photos/seed/${id}/400/600`,
            likedBy: [],
            isOnline: Math.random() < 0.7, // 70% chance of being online
            isPremium: category !== 'BASIC' ? Math.random() < 0.2 : false,
        });
    }
    return users;
};
