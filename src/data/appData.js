// Fake data for non-menu screens (profile, orders, addresses, payments, etc.)

export const user = {
  name: 'Dipak Barman',
  phone: '+91 98765 43210',
  email: 'dipakbarman080@gmail.com',
  avatar: 'https://i.pravatar.cc/200?img=12',
  memberSince: 'Jan 2024',
};

export const addresses = [
  { id: 'ad1', label: 'Home', type: '🏠', line: '12B, Lake Garden, Kolkata', phone: '+91 98765 43210', isDefault: true },
  { id: 'ad2', label: 'Work', type: '🏢', line: 'Sector V, Salt Lake, Kolkata', phone: '+91 98765 43210', isDefault: false },
  { id: 'ad3', label: 'Other', type: '📍', line: 'New Town, Action Area II, Kolkata', phone: '+91 90000 11111', isDefault: false },
];

export const paymentMethods = [
  { id: 'pm1', type: 'UPI', label: 'Google Pay', detail: 'dipak@oksbi', icon: '📲' },
  { id: 'pm2', type: 'Card', label: 'HDFC Credit Card', detail: '•••• 4521', icon: '💳' },
  { id: 'pm3', type: 'Wallet', label: 'FoodDel Wallet', detail: '₹250 balance', icon: '👛' },
  { id: 'pm4', type: 'COD', label: 'Cash on Delivery', detail: 'Pay at doorstep', icon: '💵' },
];

export const walletTxns = [
  { id: 't1', title: 'Cashback - Order #4821', amount: +40, date: 'Jun 6' },
  { id: 't2', title: 'Paid - Pizza Cloud', amount: -320, date: 'Jun 4' },
  { id: 't3', title: 'Added money', amount: +500, date: 'Jun 1' },
  { id: 't4', title: 'Refund - Cancelled order', amount: +180, date: 'May 28' },
];

export const coupons = [
  { id: 'cp1', code: 'WELCOME50', desc: '50% OFF up to ₹100 on first order', min: 199 },
  { id: 'cp2', code: 'FREEDEL', desc: 'Free delivery on orders above ₹149', min: 149 },
  { id: 'cp3', code: 'FLAT75', desc: 'Flat ₹75 OFF', min: 299 },
  { id: 'cp4', code: 'WEEKEND20', desc: '20% OFF (weekends only)', min: 249 },
];

export const offers = [
  { id: 'of1', title: '60% OFF', sub: 'Use code TASTY60', color: '#FC8019' },
  { id: 'of2', title: 'Free Delivery', sub: 'On all orders today', color: '#E23744' },
  { id: 'of3', title: 'Flat ₹125 OFF', sub: 'Orders above ₹499', color: '#0F8A65' },
];

export const orders = [
  {
    id: '#4821',
    restaurant: 'Spice Junction',
    items: ['Chicken Biryani x1', 'Butter Naan x2'],
    total: 310,
    status: 'Delivered',
    date: 'Jun 6, 2026 · 8:42 PM',
    rated: false,
  },
  {
    id: '#4790',
    restaurant: 'Pizza Cloud',
    items: ['Margherita Pizza x1', 'Garlic Bread x1'],
    total: 320,
    status: 'Delivered',
    date: 'Jun 4, 2026 · 1:15 PM',
    rated: true,
  },
  {
    id: '#4763',
    restaurant: 'Burger Theory',
    items: ['Classic Chicken Burger x2'],
    total: 298,
    status: 'Cancelled',
    date: 'May 28, 2026 · 9:30 PM',
    rated: false,
  },
];

export const notifications = [
  { id: 'n1', icon: '🎉', title: 'Flat 60% OFF!', body: 'Order now and save big with code TASTY60.', time: '2h ago', unread: true },
  { id: 'n2', icon: '🛵', title: 'Order delivered', body: 'Your order #4821 was delivered. Enjoy!', time: '1d ago', unread: false },
  { id: 'n3', icon: '💰', title: '₹40 cashback credited', body: 'Cashback for order #4821 added to wallet.', time: '1d ago', unread: false },
  { id: 'n4', icon: '🍕', title: 'Craving pizza?', body: 'Buy 1 Get 1 Free at Pizza Cloud.', time: '3d ago', unread: false },
];

export const trackingSteps = [
  { id: 's1', title: 'Order Confirmed', sub: 'Restaurant accepted your order', done: true, time: '8:42 PM' },
  { id: 's2', title: 'Preparing', sub: 'Your food is being prepared', done: true, time: '8:46 PM' },
  { id: 's3', title: 'Out for Delivery', sub: 'Rahul is on the way', done: true, time: '9:02 PM' },
  { id: 's4', title: 'Delivered', sub: 'Enjoy your meal!', done: false, time: 'Est. 9:18 PM' },
];

export const faqs = [
  { id: 'f1', q: 'How do I track my order?', a: 'Go to Orders > select your active order > Track. You can see live status and the delivery partner location.' },
  { id: 'f2', q: 'How do I cancel an order?', a: 'You can cancel within 60 seconds of placing the order from the tracking screen, free of charge.' },
  { id: 'f3', q: 'When will I get my refund?', a: 'Refunds are processed within 3–5 business days to your original payment method or wallet.' },
  { id: 'f4', q: 'How do I apply a coupon?', a: 'On the cart screen, tap "Apply Coupon", choose a code, and your discount applies instantly.' },
];

export const filters = {
  sort: ['Relevance', 'Rating: High to Low', 'Delivery Time', 'Cost: Low to High', 'Cost: High to Low'],
  quick: ['Pure Veg', 'Rating 4.0+', 'Offers', 'Fast Delivery', 'New on FoodDel'],
};

export const onboarding = [
  { id: 'o1', emoji: '🍔', title: 'Order from top restaurants', sub: 'Thousands of dishes from the best places near you, delivered fast.' },
  { id: 'o2', emoji: '🛵', title: 'Lightning fast delivery', sub: 'Track your order live, right to your doorstep.' },
  { id: 'o3', emoji: '🎁', title: 'Exclusive offers & rewards', sub: 'Save more with coupons, cashback and referrals.' },
];
