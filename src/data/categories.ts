export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'stationery', name: 'Stationery & Notes', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=480&q=75' },
  { id: 'snacks', name: 'Campus Snacks', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=480&q=75' },
  { id: 'study-gear', name: 'Study Gear', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=480&q=75' },
  { id: 'hydration', name: 'Bottles & Hydration', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&q=75' },
  { id: 'hostel', name: 'Hostel Essentials', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=480&q=75' },
];
