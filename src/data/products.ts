export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  { id: 'spiral-notebook', categoryId: 'stationery', name: 'A5 Spiral Notebook', price: 89, quantity: '160 pages', image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=480&q=75' },
  { id: 'gel-pen', categoryId: 'stationery', name: 'Black Gel Pen', price: 35, quantity: '1 pen', image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=480&q=75' },
  { id: 'chocolate-bites', categoryId: 'snacks', name: 'Chocolate Bites', price: 65, quantity: '100 g pack', image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=480&q=75' },
  { id: 'snack-selection', categoryId: 'snacks', name: 'Snack Selection', price: 120, quantity: 'Assorted pack', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=480&q=75' },
  { id: 'desk-lamp', categoryId: 'study-gear', name: 'Desk Study Lamp', price: 699, quantity: '1 lamp', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=480&q=75' },
  { id: 'workspace-kit', categoryId: 'study-gear', name: 'Study Workspace Kit', price: 299, quantity: '1 kit', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=480&q=75' },
  { id: 'steel-bottle', categoryId: 'hydration', name: 'Steel Water Bottle', price: 399, quantity: '750 ml', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=480&q=75' },
  { id: 'travel-cup', categoryId: 'hydration', name: 'Campus Travel Cup', price: 249, quantity: '350 ml', image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=480&q=75' },
];
