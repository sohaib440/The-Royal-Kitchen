export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  available: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  type: 'dine-in' | 'takeaway' | 'delivery';
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  table?: number;
  total: number;
  tax: number;
  subtotal: number;
  discount: number;
  notes: string;
  createdAt: string;
  customerName?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes: string;
}

export interface TableInfo {
  id: number;
  name: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved';
  currentOrder?: string;
}

export const menuCategories = ['All', 'BBQ', 'Fast Food', 'Chinese', 'Drinks', 'Desserts'];

export const menuItems: MenuItem[] = [
  { id: '1', name: 'Royal BBQ Platter', price: 34.99, category: 'BBQ', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', description: 'Assorted grilled meats with signature sauce', available: true },
  { id: '2', name: 'Smoky Ribs', price: 28.99, category: 'BBQ', image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400', description: 'Slow-cooked ribs with hickory glaze', available: true },
  { id: '3', name: 'Grilled Lamb Chops', price: 38.99, category: 'BBQ', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400', description: 'Tender lamb chops with rosemary', available: true },
  { id: '4', name: 'BBQ Chicken Wings', price: 18.99, category: 'BBQ', image: 'https://images.unsplash.com/photo-1527477396000-e27163b4bfd2?w=400', description: 'Crispy wings with spicy BBQ sauce', available: true },
  { id: '5', name: 'Wagyu Burger', price: 24.99, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', description: 'Premium wagyu beef burger', available: true },
  { id: '6', name: 'Truffle Fries', price: 14.99, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', description: 'Crispy fries with truffle oil', available: true },
  { id: '7', name: 'Chicken Tender Basket', price: 16.99, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400', description: 'Golden tenders with dipping sauces', available: true },
  { id: '8', name: 'Kung Pao Chicken', price: 22.99, category: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400', description: 'Spicy chicken with peanuts', available: true },
  { id: '9', name: 'Dim Sum Platter', price: 26.99, category: 'Chinese', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400', description: 'Assorted steamed dumplings', available: true },
  { id: '10', name: 'Peking Duck', price: 42.99, category: 'Chinese', image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=400', description: 'Crispy duck with pancakes', available: true },
  { id: '11', name: 'Fried Rice Supreme', price: 18.99, category: 'Chinese', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', description: 'Wok-fried rice with prawns', available: true },
  { id: '12', name: 'Royal Mocktail', price: 12.99, category: 'Drinks', image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400', description: 'Signature berry mocktail', available: true },
  { id: '13', name: 'Fresh Mango Lassi', price: 8.99, category: 'Drinks', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400', description: 'Creamy mango yogurt drink', available: true },
  { id: '14', name: 'Sparkling Lemonade', price: 9.99, category: 'Drinks', image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=400', description: 'Fizzy lemon with mint', available: true },
  { id: '15', name: 'Chocolate Lava Cake', price: 16.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400', description: 'Warm chocolate cake with molten center', available: true },
  { id: '16', name: 'Crème Brûlée', price: 14.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400', description: 'Classic French custard dessert', available: true },
];

export const tables: TableInfo[] = [
  { id: 1, name: 'Table 1', seats: 2, status: 'available' },
  { id: 2, name: 'Table 2', seats: 2, status: 'occupied', currentOrder: 'ORD-001' },
  { id: 3, name: 'Table 3', seats: 4, status: 'available' },
  { id: 4, name: 'Table 4', seats: 4, status: 'reserved' },
  { id: 5, name: 'Table 5', seats: 6, status: 'occupied', currentOrder: 'ORD-002' },
  { id: 6, name: 'Table 6', seats: 6, status: 'available' },
  { id: 7, name: 'Table 7', seats: 8, status: 'available' },
  { id: 8, name: 'Table 8', seats: 4, status: 'occupied', currentOrder: 'ORD-003' },
  { id: 9, name: 'VIP 1', seats: 10, status: 'reserved' },
  { id: 10, name: 'VIP 2', seats: 12, status: 'available' },
];

export const sampleOrders: Order[] = [
  {
    id: 'ORD-001', type: 'dine-in', status: 'preparing', table: 2,
    items: [
      { menuItem: menuItems[0], quantity: 1, notes: '' },
      { menuItem: menuItems[11], quantity: 2, notes: 'No ice' },
    ],
    subtotal: 60.97, tax: 6.10, discount: 0, total: 67.07, notes: '', createdAt: new Date().toISOString(),
  },
  {
    id: 'ORD-002', type: 'dine-in', status: 'pending', table: 5,
    items: [
      { menuItem: menuItems[9], quantity: 1, notes: '' },
      { menuItem: menuItems[8], quantity: 1, notes: 'Extra sauce' },
    ],
    subtotal: 69.98, tax: 7.00, discount: 5, total: 71.98, notes: 'Birthday dinner', createdAt: new Date().toISOString(),
  },
  {
    id: 'ORD-003', type: 'takeaway', status: 'ready',
    items: [
      { menuItem: menuItems[4], quantity: 2, notes: 'Well done' },
      { menuItem: menuItems[5], quantity: 1, notes: '' },
    ],
    subtotal: 64.97, tax: 6.50, discount: 0, total: 71.47, notes: '', createdAt: new Date().toISOString(), customerName: 'John D.',
  },
];

export const dailySalesData = [
  { hour: '9AM', sales: 120 }, { hour: '10AM', sales: 280 },
  { hour: '11AM', sales: 450 }, { hour: '12PM', sales: 890 },
  { hour: '1PM', sales: 1020 }, { hour: '2PM', sales: 680 },
  { hour: '3PM', sales: 420 }, { hour: '4PM', sales: 350 },
  { hour: '5PM', sales: 520 }, { hour: '6PM', sales: 780 },
  { hour: '7PM', sales: 1150 }, { hour: '8PM', sales: 980 },
];

export const weeklySalesData = [
  { day: 'Mon', revenue: 2400 }, { day: 'Tue', revenue: 1890 },
  { day: 'Wed', revenue: 3200 }, { day: 'Thu', revenue: 2780 },
  { day: 'Fri', revenue: 4100 }, { day: 'Sat', revenue: 5200 },
  { day: 'Sun', revenue: 4800 },
];

export const topSellingItems = [
  { name: 'Royal BBQ Platter', sold: 145, revenue: 5073 },
  { name: 'Peking Duck', sold: 98, revenue: 4213 },
  { name: 'Wagyu Burger', sold: 132, revenue: 3299 },
  { name: 'Dim Sum Platter', sold: 87, revenue: 2348 },
  { name: 'Chocolate Lava Cake', sold: 76, revenue: 1291 },
];

export const testimonials = [
  { name: 'Sarah Johnson', rating: 5, text: 'An absolutely divine dining experience. The ambiance is unmatched and every dish is a masterpiece.', avatar: 'SJ' },
  { name: 'Michael Chen', rating: 5, text: 'The Peking Duck here rivals the best in Beijing. Truly exceptional quality and presentation.', avatar: 'MC' },
  { name: 'Emily Rodriguez', rating: 4, text: 'Perfect for special occasions. The staff treats you like royalty and the food is outstanding.', avatar: 'ER' },
  { name: 'David Kim', rating: 5, text: 'From the Royal BBQ Platter to the Crème Brûlée — every course was a symphony of flavors.', avatar: 'DK' },
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600',
  'https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=600',
  'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
  'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600',
];
