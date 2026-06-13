import { Product, Coupon, Customer, Order, InventoryAdjustment, MarketingCampaign, SystemNotification, Review } from './types';

// Let's create realistic products that match the Homedine layout exactly
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-drinkware',
    name: 'EcoSip Reusable Thermal Bottle',
    sku: 'HD-DRINK-402',
    category: 'Drinkware',
    brand: 'Homedine',
    price: 43.85,
    salePrice: 38.00,
    stock: 120,
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=600' // Stylish reusable bottle
    ],
    description: 'Beautiful double-walled insulated stainless steel bottle. Keeps your beverage hot for 12 hours or ice-cold for 24 hours. Finished in an elegant durable powder finish.',
    specifications: {
      'Capacity': '750ml / 25oz',
      'Material': '18/8 food-grade Stainless Steel',
      'Coating': 'Non-toxic, Lead-free Powder Coat',
      'Leakproof': 'Yes, silicon-gasket bamboo wooden lid'
    },
    badge: 'Promotion',
    colors: ['#3b5a45', '#cfba97', '#4da1a9', '#f2ab87'], // Sage green, sand beige, Ocean teal, Soft orange
    rating: 4.8,
    tags: ['Best Seller', 'Thermal', 'Eco-friendly'],
    reviews: [
      {
        id: 'rev-drink-1',
        customerName: 'Jane Cooper',
        rating: 5,
        comment: "Excellent thermal quality! The beautiful dusty sage green is absolutely perfect. Keeps my tea boiling hot for hours.",
        date: '2026-05-12',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
      }
    ],
    seoTitle: 'EcoSip Reusable Thermal Bottle | Sustainable Kitchen Homedine',
    seoDescription: 'High quality reusable double-walled thermal flask with a leakproof bamboo lid. Free of BPA, lead, or toxins.'
  },
  {
    id: 'prod-cookware',
    name: 'OasisSteam Non-Toxic Pot & Cookware Duo',
    sku: 'HD-COOK-208',
    category: 'Cookware',
    brand: 'Homedine',
    price: 78.35,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=600' // Ceramic green casserole
    ],
    description: 'Say goodbye to heavy metals and non-stick toxic fumes. These ceramic pots are crafted for sustainable thermal cooking, distributing heat perfectly cleanly.',
    specifications: {
      'Sizes Included': '2.5L Casserole, 1.2L Saucepot',
      'Base Material': 'Reinforced Cast Aluminum',
      'Coating': 'Mineral-Derived Ceramic Non-Stick Coating',
      'Oven Safe': 'Up to 450°F (230°C)'
    },
    badge: 'New',
    colors: ['#a3b899', '#f4ce97', '#d07f59'], // Soft sage, sand, terracotta
    rating: 4.9,
    tags: ['Mineral Coating', 'Cookware', 'Non-toxic'],
    reviews: [
      {
        id: 'rev-cook-1',
        customerName: 'Darlene Robertson',
        rating: 5,
        comment: "Love Homedine's glass jars and ceramic pots. Fantastic products and fast delivery. My kitchen feels so much greener!",
        date: '2026-06-02',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
      }
    ],
    seoTitle: 'OasisSteam Cookware | Planet Friendly Ceramic Cookware Set',
    seoDescription: 'Cast aluminium pots wrapped in premium eco non-toxic ceramic coating. Fully free of PFOA, PFAS, lead, and cadmium.'
  },
  {
    id: 'prod-kettle',
    name: 'Homedine Kettle & Toaster Eco Combo',
    sku: 'HD-APPL-902',
    category: 'Appliances',
    brand: 'Homedine',
    price: 143.65,
    stock: 8, // Low Stock Alert target!
    images: [
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=600' // Beautiful olive toaster and tea kettle
    ],
    description: 'A beautiful breakfast set combining organic design cues with high efficiency, using recycled shell composites to reduce plastic footprint by 74%.',
    specifications: {
      'Kettle Power': '2200W with Eco-Boil Single Cup Mode',
      'Toaster Slots': '2 Extra-wide slots with organic toast mapping',
      'Shell Material': '74% Post-Consumer Recycled Polymer',
      'Energy Saving Rating': 'Grade A+++ (Eco Mode active)'
    },
    badge: 'Customer favorite',
    colors: ['#596e5d', '#dfd3c3', '#abb59f'],
    rating: 4.9,
    tags: ['Eco Appliances', 'Energy Saver', 'Recycled Composite'],
    reviews: [
      {
        id: 'rev-appl-1',
        customerName: 'Esther Howard',
        rating: 5,
        comment: "This is hands down the most beautiful appliance sitting on our counter. Safe eco-plastics and super quiet boil.",
        date: '2026-05-30',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
      }
    ]
  },
  {
    id: 'prod-utensil',
    name: 'NatureSip Bamboo Made Utensil Holder',
    sku: 'HD-WOOD-101',
    category: 'Storage',
    brand: 'Homedine',
    price: 26.27,
    stock: 75,
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600' // Bamboo utensils
    ],
    description: 'Keep your counter organic and highly organized. Hand-carved from 100% sustainable FSC-Certified bamboo without toxic solvents or glues.',
    specifications: {
      'Standard Dimensions': '6.7" Height x 4.5" Diameter',
      'Wood Source': 'FSC-Certified Premium Moso Bamboo',
      'Treatment': 'Natural beeswax food-safe sealing',
      'Drainage System': 'Concealed base slits'
    },
    badge: 'New',
    colors: ['#cfba97', '#3b5a45', '#dfdf39'],
    rating: 4.7,
    tags: ['Sustainable Wood', 'FSC-Certified', 'Counter Storage'],
    reviews: [
      {
        id: 'rev-wood-1',
        customerName: 'Jacob Jones',
        rating: 4,
        comment: "Minimal, clean, smells wonderful and woody. Safely fits 12 mixing spoons and whisks without tipping over.",
        date: '2026-06-10',
        verified: true,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
      }
    ]
  },
  {
    id: 'prod-pan',
    name: 'SizzlePro Non-Stick Ceramic Skillet',
    sku: 'HD-COOK-311',
    category: 'Cookware',
    brand: 'Homedine',
    price: 52.00,
    salePrice: 48.00,
    stock: 62,
    images: [
      'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'High performance skillet with deep-draw steel heat ring. Uses zero PFAS. Ideal for pristine frying, easy cleaning, and eco-friendly kitchen sustainability.',
    specifications: {
      'Size': '10.5 inches diameter',
      'Handle': 'Cool-touch organic ash wood',
      'Toxin Free': '100% PFOA, Lead, and Cadmium Free'
    },
    badge: 'Bestseller',
    colors: ['#424d45', '#9ab3a0'],
    rating: 4.7,
    tags: ['Pan', 'Ash Wood Handle', 'Mineral Ceramic'],
    reviews: []
  },
  {
    id: 'prod-board',
    name: 'Grain Slice Premium Bamboo Board Duo',
    sku: 'HD-WOOD-082',
    category: 'Storage',
    brand: 'Homedine',
    price: 34.50,
    stock: 89,
    images: [
      'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Set of two chopping and serving boards featuring cross-lamination for incredible warp-resistance. Elegantly curved edges double as handles.',
    specifications: {
      'Sizes': 'Large: 15" x 10", Medium: 12" x 8"',
      'Eco-Rating': 'Carbon Negative Production'
    },
    badge: 'Low Stock',
    colors: ['#cfba97', '#eccd8e'],
    rating: 4.8,
    tags: ['Boards', 'Wood Craft', 'Carbon Negative'],
    reviews: []
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'ECO20',
    discountType: 'Percentage',
    discountValue: 20,
    minSubtotalRequired: 50,
    usageLimit: 200,
    usageCount: 45,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    description: 'Get 20% off all kitchenware with purchase over $50'
  },
  {
    id: 'c-2',
    code: 'WELCOMECARD',
    discountType: 'Fixed Amount',
    discountValue: 15,
    minSubtotalRequired: 30,
    usageLimit: 1000,
    usageCount: 182,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    isActive: true,
    description: '$15 absolute savings on your initial shop'
  },
  {
    id: 'c-3',
    code: 'SPRINGGREEN',
    discountType: 'Percentage',
    discountValue: 10,
    minSubtotalRequired: 10,
    usageLimit: 50,
    usageCount: 49, // Close to exhausted!
    startDate: '2026-03-01',
    endDate: '2026-07-31',
    isActive: true,
    description: 'Spring sale special 10% off storewide.'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Jane Cooper',
    email: 'jane.cooper@ecohealth.net',
    phone: '+1 (555) 438-2931',
    loyaltyPoints: 345,
    totalOrders: 6,
    totalSpent: 428.15,
    joinedDate: '2025-08-14',
    segment: 'Eco-Activists',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    internalNotes: 'Prefers items finished in custom Sage Green. Active blogger.'
  },
  {
    id: 'cust-2',
    name: 'Darlene Robertson',
    email: 'darlene.r@outlook.com',
    phone: '+1 (555) 902-1823',
    loyaltyPoints: 120,
    totalOrders: 3,
    totalSpent: 265.80,
    joinedDate: '2026-01-20',
    segment: 'VIP Customers',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    internalNotes: 'Extremely vocal advocate of zero-plastic shipping options.'
  },
  {
    id: 'cust-3',
    name: 'Jacob Jones',
    email: 'j.jones@gmail.com',
    phone: '+1 (555) 302-8854',
    loyaltyPoints: 400,
    totalOrders: 9,
    totalSpent: 789.20,
    joinedDate: '2024-11-05',
    segment: 'VIP Customers',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    internalNotes: 'Order dispatcher should make sure bamboo products are inspected carefully before boxing.'
  },
  {
    id: 'cust-4',
    name: 'Esther Howard',
    email: 'esther.howard@gmail.com',
    phone: '+1 (555) 211-5490',
    loyaltyPoints: 80,
    totalOrders: 2,
    totalSpent: 169.92,
    joinedDate: '2026-04-12',
    segment: 'Brand New Buyers',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    internalNotes: 'Joined through the Spring Green influencer campaign.'
  }
];

export const INITIAL_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: 'camp-1',
    name: 'Zero-Waste Kitchen Summer Promo',
    channel: 'Social',
    status: 'Active',
    startDate: '2026-05-15',
    endDate: '2026-08-31',
    budget: 2500,
    revenueGenerated: 14850,
    ctr: 4.85,
    leadsCount: 1640,
    description: 'Instagram & Pinterest micro-influencer product placements targeting plastic-free swaps.'
  },
  {
    id: 'camp-2',
    name: 'Loyalty Upgrade Newsletter v4',
    channel: 'Email',
    status: 'Completed',
    startDate: '2026-04-01',
    endDate: '2026-04-20',
    budget: 450,
    revenueGenerated: 6220,
    ctr: 11.20,
    leadsCount: 450,
    description: 'Encouraging registered users with >200 loyalty points to try our newly designed glass canisters.'
  },
  {
    id: 'camp-3',
    name: 'Greener Living Google Banner Ads',
    channel: 'Web Banner',
    status: 'Draft',
    startDate: '2026-07-01',
    endDate: '2026-09-30',
    budget: 4000,
    revenueGenerated: 0,
    ctr: 0.00,
    leadsCount: 0,
    description: 'Display network banners showcasing natural bamboo and FSC-Certified kitchenware.'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-98210',
    customerId: 'cust-1',
    customerName: 'Jane Cooper',
    customerEmail: 'jane.cooper@ecohealth.net',
    items: [
      {
        product: INITIAL_PRODUCTS[0], // EcoSip Reusable Thermal Bottle
        quantity: 2,
        selectedColor: '#3b5a45'
      },
      {
        product: INITIAL_PRODUCTS[3], // Bamboo holder
        quantity: 1,
        selectedColor: '#cfba97'
      }
    ],
    subtotal: 113.97,
    discount: 22.79, // 20% ECO20 applied
    shippingFee: 0.00, // free over $100
    tax: 9.12,
    total: 100.30,
    status: 'Shipped',
    createdAt: '2026-06-11T14:24:00Z',
    shippingAddress: {
      fullName: 'Jane Cooper',
      street: '1428 Maple Road, Apt 4B',
      city: 'Portland',
      postalCode: '97201',
      country: 'USA',
      phone: '+1 (555) 438-2931'
    },
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    trackingNumber: 'HS-773129-US',
    customerNotes: 'Please wrap carefully in recycled paper. Do not use plastic bubble wrap!',
    history: [
      { status: 'Pending', timestamp: '2026-06-11T14:24:00Z', note: 'Order submission via Customer Storefront.' },
      { status: 'Paid', timestamp: '2026-06-11T14:30:00Z', note: 'Credit Card transaction approved transaction ID #ch_3M498.' },
      { status: 'Processing', timestamp: '2026-06-12T09:00:00Z', note: 'Assigned to Depot-West Warehouse.' },
      { status: 'Packed', timestamp: '2026-06-12T13:45:00Z', note: 'Packed using 100% biodegradable honeycomb kraft wrap.' },
      { status: 'Shipped', timestamp: '2026-06-13T08:00:00Z', note: 'Dispatched via DHL Green Fleet. Airway bill HS-773129-US.' }
    ]
  },
  {
    id: 'ORD-98205',
    customerId: 'cust-2',
    customerName: 'Darlene Robertson',
    customerEmail: 'darlene.r@outlook.com',
    items: [
      {
        product: INITIAL_PRODUCTS[1], // Stockpot duo
        quantity: 1,
        selectedColor: '#a3b899'
      }
    ],
    subtotal: 78.35,
    discount: 0.00,
    shippingFee: 8.50,
    tax: 6.27,
    total: 93.12,
    status: 'Paid',
    createdAt: '2026-06-12T16:11:00Z',
    shippingAddress: {
      fullName: 'Darlene Robertson',
      street: '492 Orchard Avenue',
      city: 'Seattle',
      postalCode: '98101',
      country: 'USA',
      phone: '+1 (555) 902-1823'
    },
    paymentMethod: 'E-Wallet',
    paymentStatus: 'Paid',
    history: [
      { status: 'Pending', timestamp: '2026-06-12T16:11:00Z', note: 'Order placed via homedine-storefront.' },
      { status: 'Paid', timestamp: '2026-06-12T16:12:00Z', note: 'Wallet payment balance deducted.' }
    ]
  },
  {
    id: 'ORD-98199',
    customerId: 'cust-3',
    customerName: 'Jacob Jones',
    customerEmail: 'j.jones@gmail.com',
    items: [
      {
        product: INITIAL_PRODUCTS[2], // Kettle combo
        quantity: 1,
        selectedColor: '#596e5d'
      },
      {
        product: INITIAL_PRODUCTS[0], // thermal bottle
        quantity: 1,
        selectedColor: '#cfba97'
      }
    ],
    subtotal: 187.50,
    discount: 15.00, // WELCOMECARD applied
    shippingFee: 0.00,
    tax: 13.80,
    total: 186.30,
    status: 'Delivered',
    createdAt: '2026-06-08T10:15:00Z',
    shippingAddress: {
      fullName: 'Jacob Jones',
      street: '211 Silver Coast Blvd',
      city: 'San Francisco',
      postalCode: '94107',
      country: 'USA',
      phone: '+1 (555) 302-8854'
    },
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    trackingNumber: 'HS-662283-US',
    history: [
      { status: 'Pending', timestamp: '2026-06-08T10:15:00Z', note: 'Order placed.' },
      { status: 'Paid', timestamp: '2026-06-08T10:18:00Z', note: 'Invoice generated.' },
      { status: 'Shipped', timestamp: '2026-06-09T09:00:00Z', note: 'Shipped via FedEx Carbon Neutral.' },
      { status: 'Delivered', timestamp: '2026-06-11T15:30:00Z', note: 'Delivered directly to mailbox. Signature on file.' }
    ]
  }
];

export const INITIAL_ADJUSTMENTS: InventoryAdjustment[] = [
  {
    id: 'adj-01',
    productId: 'prod-kettle',
    productName: 'Homedine Kettle & Toaster Eco Combo',
    sku: 'HD-APPL-902',
    adjustmentType: 'Restock',
    quantityChange: 15,
    warehouse: 'Main Hub Depot',
    reason: 'Receive merchant batch shipment #HA-9932 from fabrication unit.',
    date: '2026-06-10',
    operator: 'Marcus Vance'
  },
  {
    id: 'adj-02',
    productId: 'prod-drinkware',
    productName: 'EcoSip Reusable Thermal Bottle',
    sku: 'HD-DRINK-402',
    adjustmentType: 'Damage',
    quantityChange: -3,
    warehouse: 'West Coast Logistics',
    reason: 'Defective silicon seals detected on batch 12A.',
    date: '2026-06-12',
    operator: 'Sarah Higgins'
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'n-1',
    title: 'Low Stock Alert',
    description: 'Homedine Kettle & Toaster Eco Combo is down to 8 units in stock (threshold: 10)',
    type: 'inventory',
    isRead: false,
    timestamp: '2026-06-13T03:10:00Z'
  },
  {
    id: 'n-2',
    title: 'Critical Sale Completed',
    description: 'Jane Cooper completed purchase ORD-98210 valued at $100.30',
    type: 'order',
    isRead: true,
    timestamp: '2026-06-11T14:30:00Z'
  },
  {
    id: 'n-3',
    title: 'New Customer Registrant',
    description: 'Esther Howard registered an active customer profile today.',
    type: 'customer',
    isRead: false,
    timestamp: '2026-06-13T04:00:00Z'
  }
];
