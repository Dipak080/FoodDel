// Fake JSON data for the food-delivery app (Zomato / Swiggy style).

export const categories = [
  { id: 'c1', name: 'Pizza', emoji: '🍕' },
  { id: 'c2', name: 'Biryani', emoji: '🍛' },
  { id: 'c3', name: 'Burger', emoji: '🍔' },
  { id: 'c4', name: 'Chinese', emoji: '🥡' },
  { id: 'c5', name: 'South Indian', emoji: '🥘' },
  { id: 'c6', name: 'Desserts', emoji: '🍰' },
  { id: 'c7', name: 'Rolls', emoji: '🌯' },
  { id: 'c8', name: 'Healthy', emoji: '🥗' },
];

export const restaurants = [
  {
    id: 'r1',
    name: 'Spice Junction',
    cuisines: ['North Indian', 'Biryani', 'Tandoor'],
    rating: 4.3,
    deliveryTime: 32,
    priceForTwo: 400,
    distance: 1.8,
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
    offer: '50% OFF up to ₹100',
    isVeg: false,
    promoted: true,
  },
  {
    id: 'r2',
    name: 'Pizza Cloud',
    cuisines: ['Pizza', 'Italian', 'Fast Food'],
    rating: 4.1,
    deliveryTime: 28,
    priceForTwo: 500,
    distance: 2.4,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    offer: 'Buy 1 Get 1 Free',
    isVeg: true,
    promoted: false,
  },
  {
    id: 'r3',
    name: 'Burger Theory',
    cuisines: ['Burgers', 'American', 'Beverages'],
    rating: 4.5,
    deliveryTime: 22,
    priceForTwo: 350,
    distance: 1.1,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    offer: 'Free delivery',
    isVeg: false,
    promoted: true,
  },
  {
    id: 'r4',
    name: 'Wok & Roll',
    cuisines: ['Chinese', 'Asian', 'Momos'],
    rating: 4.0,
    deliveryTime: 35,
    priceForTwo: 450,
    distance: 3.2,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800',
    offer: '20% OFF',
    isVeg: false,
    promoted: false,
  },
  {
    id: 'r5',
    name: 'Green Bowl',
    cuisines: ['Healthy', 'Salads', 'Vegan'],
    rating: 4.6,
    deliveryTime: 26,
    priceForTwo: 380,
    distance: 0.9,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
    offer: 'Flat ₹75 OFF',
    isVeg: true,
    promoted: false,
  },
];

// Menus keyed by restaurant id. Items may have `addonGroups`.
export const menus = {
  r1: [
    {
      category: 'Recommended',
      items: [
        {
          id: 'i1',
          name: 'Chicken Biryani',
          description: 'Aromatic basmati rice cooked with tender chicken.',
          price: 220,
          isVeg: false,
          rating: 4.4,
          image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
          addonGroups: [
            {
              id: 'g_portion',
              title: 'Choose portion',
              required: true,
              type: 'single',
              options: [
                { id: 'a_half', name: 'Half', price: 0 },
                { id: 'a_full', name: 'Full', price: 90 },
              ],
            },
            {
              id: 'g_extra',
              title: 'Add extras',
              required: false,
              type: 'multi',
              maxSelect: 3,
              options: [
                { id: 'a_egg', name: 'Boiled Egg', price: 20 },
                { id: 'a_raita', name: 'Raita', price: 30 },
                { id: 'a_gravy', name: 'Extra Gravy', price: 40 },
              ],
            },
          ],
        },
        {
          id: 'i2',
          name: 'Butter Naan',
          description: 'Soft tandoori bread brushed with butter.',
          price: 45,
          isVeg: true,
          rating: 4.2,
          image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
          addonGroups: [],
        },
      ],
    },
  ],
  r2: [
    {
      category: 'Pizzas',
      items: [
        {
          id: 'i3',
          name: 'Margherita Pizza',
          description: 'Classic cheese & tomato pizza.',
          price: 199,
          isVeg: true,
          rating: 4.3,
          image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
          addonGroups: [
            {
              id: 'g_size',
              title: 'Select size',
              required: true,
              type: 'single',
              options: [
                { id: 'a_reg', name: 'Regular (7")', price: 0 },
                { id: 'a_med', name: 'Medium (10")', price: 120 },
                { id: 'a_lar', name: 'Large (13")', price: 250 },
              ],
            },
            {
              id: 'g_top',
              title: 'Extra toppings',
              required: false,
              type: 'multi',
              maxSelect: 4,
              options: [
                { id: 'a_cheese', name: 'Extra Cheese', price: 60 },
                { id: 'a_olive', name: 'Olives', price: 40 },
                { id: 'a_corn', name: 'Sweet Corn', price: 30 },
                { id: 'a_jala', name: 'Jalapeños', price: 35 },
              ],
            },
          ],
        },
      ],
    },
  ],
  r3: [
    {
      category: 'Burgers',
      items: [
        {
          id: 'i4',
          name: 'Classic Chicken Burger',
          description: 'Crispy chicken patty with lettuce & mayo.',
          price: 149,
          isVeg: false,
          rating: 4.6,
          image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400',
          addonGroups: [
            {
              id: 'g_combo',
              title: 'Make it a combo',
              required: false,
              type: 'single',
              options: [
                { id: 'a_none', name: 'No combo', price: 0 },
                { id: 'a_fries', name: '+ Fries & Coke', price: 90 },
              ],
            },
            {
              id: 'g_addon',
              title: 'Add-ons',
              required: false,
              type: 'multi',
              maxSelect: 3,
              options: [
                { id: 'a_patty', name: 'Extra Patty', price: 70 },
                { id: 'a_chz', name: 'Cheese Slice', price: 25 },
                { id: 'a_bacon', name: 'Bacon', price: 50 },
              ],
            },
          ],
        },
      ],
    },
  ],
};

// Default menu fallback for restaurants without an explicit menu.
export function getMenu(restaurantId) {
  return menus[restaurantId] || menus.r1;
}

export const reviews = [
  { id: 'rv1', name: 'Aarav S.', rating: 5, date: '2 days ago', text: 'Absolutely delicious! Quick delivery and hot food.' },
  { id: 'rv2', name: 'Priya M.', rating: 4, date: '5 days ago', text: 'Good portions, tasty biryani. Packaging could be better.' },
  { id: 'rv3', name: 'Rohit K.', rating: 5, date: '1 week ago', text: 'My go-to place. Never disappoints.' },
  { id: 'rv4', name: 'Neha T.', rating: 3, date: '2 weeks ago', text: 'Average taste, but the offers are great.' },
];
