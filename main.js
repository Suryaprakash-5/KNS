/* ══ KNS RESTAURANT — MENU DATA ══ */

const MENU_DATA = {
  starters: [
    {
      id: 's1', name: 'Gilafi Seekh Kebab', emoji: '🍢',
      desc: 'Minced lamb wrapped in capsicum, slow-cooked over charcoal flame.',
      price: 480, origPrice: 580, rating: 4.9, category: 'starters',
      type: 'non-veg', tags: ['bestseller', 'spicy'], available: true
    },
    {
      id: 's2', name: 'Paneer Tikka Royal', emoji: '🧀',
      desc: 'Cottage cheese marinated in saffron yogurt, grilled in tandoor.',
      price: 380, origPrice: 450, rating: 4.8, category: 'starters',
      type: 'veg', tags: ['bestseller'], available: true
    },
    {
      id: 's3', name: 'Crispy Calamari', emoji: '🦑',
      desc: 'Tender squid rings in seasoned breadcrumbs, served with garlic aioli.',
      price: 520, origPrice: null, rating: 4.7, category: 'starters',
      type: 'non-veg', tags: ['new'], available: true
    },
    {
      id: 's4', name: 'Truffle Mushroom Soup', emoji: '🍲',
      desc: 'Wild mushroom velouté with truffle oil and crispy shallots.',
      price: 320, origPrice: null, rating: 4.6, category: 'starters',
      type: 'veg', tags: [], available: true
    },
    {
      id: 's5', name: 'Prawn Koliwada', emoji: '🍤',
      desc: 'Coastal-style spiced prawns, fried crisp with kokum chutney.',
      price: 620, origPrice: 720, rating: 4.9, category: 'starters',
      type: 'non-veg', tags: ['bestseller', 'spicy'], available: true
    },
    {
      id: 's6', name: 'Stuffed Bell Peppers', emoji: '🫑',
      desc: 'Tri-colour peppers stuffed with herbed quinoa and feta cheese.',
      price: 350, origPrice: null, rating: 4.5, category: 'starters',
      type: 'veg', tags: ['new'], available: false
    }
  ],
  mains: [
    {
      id: 'm1', name: 'Raan-e-Sikandari', emoji: '🍖',
      desc: 'Slow-roasted whole leg of lamb with 24 spices and saffron gravy.',
      price: 1480, origPrice: 1800, rating: 5.0, category: 'mains',
      type: 'non-veg', tags: ['bestseller'], available: true
    },
    {
      id: 'm2', name: 'Butter Chicken Supreme', emoji: '🍗',
      desc: 'Charcoal-grilled chicken in velvety tomato-butter-cream sauce.',
      price: 520, origPrice: 620, rating: 4.9, category: 'mains',
      type: 'non-veg', tags: ['bestseller'], available: true
    },
    {
      id: 'm3', name: 'Dal Makhani Black', emoji: '🫘',
      desc: 'Black lentils slow-cooked for 24 hours with cream and butter.',
      price: 320, origPrice: null, rating: 4.8, category: 'mains',
      type: 'veg', tags: ['bestseller'], available: true
    },
    {
      id: 'm4', name: 'Lamb Shank Rogan Josh', emoji: '🥩',
      desc: 'Kashmiri-style braised lamb shank in aromatic red gravy.',
      price: 880, origPrice: 980, rating: 4.8, category: 'mains',
      type: 'non-veg', tags: [], available: true
    },
    {
      id: 'm5', name: 'Palak Paneer Gold', emoji: '🥬',
      desc: 'Fresh spinach puree with premium cottage cheese and cream.',
      price: 360, origPrice: null, rating: 4.7, category: 'mains',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'm6', name: 'Lobster Thermidor', emoji: '🦞',
      desc: 'Half-lobster in rich cognac cream sauce, gratinated with Gruyère.',
      price: 2200, origPrice: null, rating: 4.9, category: 'mains',
      type: 'non-veg', tags: ['new'], available: true
    },
    {
      id: 'm7', name: 'Mushroom Stroganoff', emoji: '🍄',
      desc: 'Wild mushrooms in Hungarian cream sauce with egg noodles.',
      price: 440, origPrice: null, rating: 4.6, category: 'mains',
      type: 'veg', tags: [], available: false
    },
    {
      id: 'm8', name: 'Hyderabadi Fish Curry', emoji: '🐟',
      desc: 'River fish in tangy tamarind-coconut curry with curry leaves.',
      price: 680, origPrice: 780, rating: 4.7, category: 'mains',
      type: 'non-veg', tags: ['spicy'], available: true
    }
  ],
  biryani: [
    {
      id: 'b1', name: 'Dum Pukht Biryani', emoji: '🍛',
      desc: 'Sealed-vessel slow-cooked biryani with aged basmati and saffron milk.',
      price: 680, origPrice: 800, rating: 5.0, category: 'biryani',
      type: 'non-veg', tags: ['bestseller'], available: true
    },
    {
      id: 'b2', name: 'Kachi Gosht Biryani', emoji: '🫕',
      desc: 'Raw marinated meat cooked together with rice in sealed handi.',
      price: 780, origPrice: null, rating: 4.9, category: 'biryani',
      type: 'non-veg', tags: ['bestseller', 'spicy'], available: true
    },
    {
      id: 'b3', name: 'Vegetable Dum Biryani', emoji: '🥗',
      desc: 'Garden vegetables and paneer layered with fragrant basmati.',
      price: 420, origPrice: 500, rating: 4.7, category: 'biryani',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'b4', name: 'Prawn Malabar Biryani', emoji: '🦐',
      desc: 'Kerala-style tiger prawns biryani with coconut milk and fried onions.',
      price: 880, origPrice: null, rating: 4.8, category: 'biryani',
      type: 'non-veg', tags: ['new'], available: true
    },
    {
      id: 'b5', name: 'Zafrani Chicken Biryani', emoji: '🍚',
      desc: 'Tender chicken pieces perfumed with Kashmiri saffron and rose water.',
      price: 560, origPrice: 640, rating: 4.8, category: 'biryani',
      type: 'non-veg', tags: ['bestseller'], available: true
    },
    {
      id: 'b6', name: 'Mushroom & Truffle Biryani', emoji: '🍄',
      desc: 'Premium porcini mushrooms with black truffle shavings and basmati.',
      price: 620, origPrice: null, rating: 4.9, category: 'biryani',
      type: 'veg', tags: ['new'], available: false
    }
  ],
  desserts: [
    {
      id: 'd1', name: 'Gulab Jamun Cheesecake', emoji: '🍰',
      desc: 'Fusion of classic gulab jamun and New York cheesecake with rabdi.',
      price: 320, origPrice: 380, rating: 4.9, category: 'desserts',
      type: 'veg', tags: ['bestseller', 'new'], available: true
    },
    {
      id: 'd2', name: 'Phirni Brûlée', emoji: '🍮',
      desc: 'Rice phirni with caramelised sugar crust, garnished with pistachio.',
      price: 280, origPrice: null, rating: 4.8, category: 'desserts',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'd3', name: 'Belgian Chocolate Lava', emoji: '🍫',
      desc: 'Warm dark chocolate fondant with vanilla bean ice cream.',
      price: 380, origPrice: 440, rating: 5.0, category: 'desserts',
      type: 'veg', tags: ['bestseller'], available: true
    },
    {
      id: 'd4', name: 'Mango Kulfi Fusion', emoji: '🥭',
      desc: 'Alphonso mango kulfi with vermicelli, rose petals and falooda.',
      price: 240, origPrice: null, rating: 4.7, category: 'desserts',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'd5', name: 'Tiramisu Royale', emoji: '☕',
      desc: 'Classic Italian tiramisu with mascarpone, espresso and gold dust.',
      price: 350, origPrice: null, rating: 4.8, category: 'desserts',
      type: 'veg', tags: ['new'], available: true
    },
    {
      id: 'd6', name: 'Shahi Tukda Tower', emoji: '🍞',
      desc: 'Layered fried bread soaked in saffron rabdi with dry fruits.',
      price: 290, origPrice: 340, rating: 4.6, category: 'desserts',
      type: 'veg', tags: [], available: false
    }
  ],
  drinks: [
    {
      id: 'dr1', name: 'Virgin Mojito Royale', emoji: '🍹',
      desc: 'Fresh mint, lime, rose syrup and sparkling water over crushed ice.',
      price: 180, origPrice: null, rating: 4.8, category: 'drinks',
      type: 'veg', tags: ['bestseller'], available: true
    },
    {
      id: 'dr2', name: 'Mango Lassi Gold', emoji: '🥤',
      desc: 'Thick Alphonso mango blended with hung curd and saffron.',
      price: 160, origPrice: 200, rating: 4.9, category: 'drinks',
      type: 'veg', tags: ['bestseller'], available: true
    },
    {
      id: 'dr3', name: 'Cold Brew Coffee', emoji: '☕',
      desc: 'Single-origin 18-hour cold brewed coffee with vanilla foam.',
      price: 220, origPrice: null, rating: 4.7, category: 'drinks',
      type: 'veg', tags: ['new'], available: true
    },
    {
      id: 'dr4', name: 'Rose Shikanji', emoji: '🌹',
      desc: 'Traditional Indian lemonade with Himalayan rose water and black salt.',
      price: 140, origPrice: null, rating: 4.6, category: 'drinks',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'dr5', name: 'Tropical Punch', emoji: '🍊',
      desc: 'Pineapple, passion fruit, orange and coconut water medley.',
      price: 200, origPrice: null, rating: 4.7, category: 'drinks',
      type: 'veg', tags: [], available: true
    },
    {
      id: 'dr6', name: 'Masala Chai Luxe', emoji: '🫖',
      desc: 'Premium Darjeeling tea with 7 hand-ground spices and cream.',
      price: 120, origPrice: null, rating: 4.8, category: 'drinks',
      type: 'veg', tags: ['bestseller'], available: true
    }
  ]
};

// Flatten all items for search
const ALL_ITEMS = Object.values(MENU_DATA).flat();

// Gallery data
const GALLERY_DATA = [
  { emoji: '🍛', label: 'Royal Biryani', sub: 'Signature Dish', size: 'large' },
  { emoji: '🥩', label: 'Grilled Raan', sub: 'Mughlai Cuisine', size: 'normal' },
  { emoji: '🍰', label: 'Artisan Desserts', sub: 'Sweet Endings', size: 'normal' },
  { emoji: '🍹', label: 'Craft Cocktails', sub: 'Premium Bar', size: 'tall' },
  { emoji: '🦞', label: 'Lobster Thermidor', sub: 'Continental', size: 'wide' },
  { emoji: '🧀', label: 'Paneer Tikka', sub: 'Tandoor Section', size: 'normal' },
  { emoji: '🍫', label: 'Chocolate Fondant', sub: 'Belgian Chocolate', size: 'normal' },
  { emoji: '🫕', label: 'Kachi Biryani', sub: 'Heritage Recipe', size: 'normal' }
];

// Testimonials data
const TESTIMONIALS_DATA = [
  {
    text: 'The Dum Pukht Biryani at KNS is the finest I have had outside of old Delhi. The saffron aroma alone is worth the visit. Truly a dining experience that stays with you.',
    name: 'Arjun Sharma', role: 'Food Critic, Hyderabad Chronicle', avatar: '👨‍💼', stars: 5
  },
  {
    text: 'We celebrated our anniversary dinner here and it was absolutely magical. The ambiance, the service, and the Lobster Thermidor — everything was beyond perfection.',
    name: 'Priya & Rohit Nair', role: 'Regular Patrons since 2018', avatar: '👩‍❤️‍👨', stars: 5
  },
  {
    text: 'As a Michelin-trained chef myself, I rarely compliment other restaurants. But KNS deserves every accolade it has received. The fusion desserts are genuinely innovative.',
    name: 'Chef Marcus Fernandes', role: 'Executive Chef, The Oberoi', avatar: '👨‍🍳', stars: 5
  },
  {
    text: 'The delivery experience is as premium as dining in. Hot, perfectly packed, arrives in 28 minutes. The Butter Chicken is the best I have tasted — silky, rich and deeply flavourful.',
    name: 'Kavitha Reddy', role: 'Verified Food Blogger', avatar: '👩‍💻', stars: 5
  },
  {
    text: 'Our corporate team lunch here set the benchmark for fine dining in Hyderabad. The staff\'s attention to detail and knowledge of each dish was exceptional.',
    name: 'Venkat Rao', role: 'Director, TechWave Solutions', avatar: '🧑‍💼', stars: 5
  }
];

// Floating dish emojis for hero
const HERO_DISHES = [
  { emoji: '🍛', x: 8, y: 20, size: 1.0, duration: 7, delay: 0 },
  { emoji: '🥩', x: 85, y: 15, size: 0.85, duration: 9, delay: 1 },
  { emoji: '🍰', x: 15, y: 70, size: 0.9, duration: 8, delay: 2 },
  { emoji: '🍹', x: 90, y: 65, size: 0.8, duration: 11, delay: 0.5 },
  { emoji: '🦞', x: 75, y: 40, size: 1.1, duration: 10, delay: 3 },
  { emoji: '🍢', x: 5, y: 45, size: 0.75, duration: 12, delay: 1.5 },
  { emoji: '🫕', x: 60, y: 80, size: 0.9, duration: 8.5, delay: 2.5 },
  { emoji: '🍫', x: 40, y: 10, size: 0.8, duration: 13, delay: 4 }
];
