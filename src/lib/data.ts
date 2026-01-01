export const navLinks = [
    { title: "Home", id: "home" },
    { title: "About", id: "about" },
    { title: "Specialties", id: "menu" },
    { title: "Stores", id: "stores" },
    { title: "Contact", id: "contact" },
];

export const brandStory = {
    headline: "Bringing Tradition to Your Table",
    paragraphs: [
        "Founded in 2015, Biryani By Kilo is a tribute to the royal culinary heritage of India. Our journey began with a simple mission: to bring the authentic taste of Dum Pukht biryani, traditionally cooked and served in sealed handis, to food lovers everywhere.",
        "We preserve the centuries-old 'Dum Pukht' technique where each biryani is slow-cooked for hours in its own sealed pot, allowing the flavors of premium basmati rice, select spices, and tender meat or fresh vegetables to meld together perfectly. This ensures that every time you order from us, you get a meal that is not just delicious but also incredibly fresh and aromatic, with its own distinct character."
    ]
};

export const brandStats = [
    { value: "500K+", label: "Happy Customers" },
    { value: "50+", label: "Locations Across India" },
    { value: "4.5★", label: "Rated on All Platforms" },
];

export const biryaniVariants = [
    {
        id: 1,
        name: 'Hyderabadi Dum Biryani',
        type: 'Chicken',
        imageId: 'biryani-hyderabadi',
        description: 'Authentic Hyderabadi style with aromatic spices and saffron sealed in dough.',
        ingredients: ['Saffron', 'Basmati', 'Yogurt', 'Fried Onions'],
        price: 349
    },
    {
        id: 2,
        name: 'Kolkata Biryani',
        type: 'Mutton',
        imageId: 'biryani-kolkata',
        description: 'Subtle, fragrant flavors with the classic addition of potatoes and boiled eggs.',
        ingredients: ['Potato', 'Egg', 'Basmati', 'Light Spices'],
        price: 449
    },
    {
        id: 3,
        name: 'Lucknowi Awadhi Biryani',
        type: 'Chicken',
        imageId: 'biryani-lucknowi',
        description: 'A royal recipe from the city of Nawabs with tender meat and fragrant saffron.',
        ingredients: ['Saffron', 'Kewra', 'Tender Chicken', 'Aged Basmati'],
        price: 399
    },
    {
        id: 4,
        name: 'Vegetable Biryani',
        type: 'Veg',
        imageId: 'biryani-veg',
        description: 'Garden-fresh vegetables slow-cooked with aromatic basmati rice and spices.',
        ingredients: ['Fresh Veggies', 'Basmati', 'Paneer', 'Mint'],
        price: 299
    },
    {
        id: 5,
        name: 'Prawn Biryani',
        type: 'Seafood',
        imageId: 'biryani-prawn',
        description: 'Succulent prawns cooked in a coastal-style masala with fragrant rice.',
        ingredients: ['Prawns', 'Coconut Milk', 'Basmati', 'Curry Leaves'],
        price: 499
    },
    {
        id: 6,
        name: 'Egg Biryani',
        type: 'Egg',
        imageId: 'biryani-egg',
        description: 'A comforting and flavorful biryani with perfectly spiced, boiled eggs.',
        ingredients: ['Eggs', 'Basmati', 'Onion Gravy', 'Spices'],
        price: 319
    }
];

export const features = [
    {
      icon: "HandiIcon",
      title: "Authentic Handi Cooking",
      description: "Each biryani is slow-cooked in individual sealed pots to lock in flavors and aroma."
    },
    {
      icon: "FreshIcon",
      title: "Fresh Daily",
      description: "No pre-cooking. Every handi is made fresh for your order with the finest ingredients."
    },
    {
      icon: "SealIcon",
      title: "Traditional Dum Pukht",
      description: "We use the sealed steam-cooking method for perfectly fluffy rice and tender meat."
    },
    {
      icon: "IngredientsIcon",
      title: "Premium Ingredients",
      description: "Using only aged basmati rice, select spices, and the highest quality meat and vegetables."
    },
    {
      icon: "CertifiedIcon",
      title: "Hygiene Certified",
      description: "Our kitchens are FSSAI approved, following the strictest standards of safety and hygiene."
    },
    {
      icon: "DeliveryIcon",
      title: "Doorstep Delivery",
      description: "Experience the magic as we deliver hot, sealed handis right to your door."
    }
];

export const storeLocations = {
    "Delhi NCR": [
      { name: "Connaught Place", address: "Inner Circle, New Delhi", phone: "9555-212-212", hours: "11 AM - 11 PM" },
      { name: "Gurgaon Sec 29", address: "Sector 29, Gurgaon", phone: "9555-212-212", hours: "11 AM - 1 AM" }
    ],
    "Mumbai": [
      { name: "Bandra West", address: "Linking Road, Bandra", phone: "9555-313-313", hours: "11 AM - 1 AM" },
      { name: "Powai", address: "Hiranandani Gardens, Powai", phone: "9555-313-313", hours: "11 AM - 11 PM" }
    ],
    "Bangalore": [
      { name: "Koramangala", address: "5th Block, Koramangala", phone: "9555-414-414", hours: "11 AM - 1 AM" },
      { name: "Indiranagar", address: "100 Feet Road, Indiranagar", phone: "9555-414-414", hours: "11 AM - 1 AM" }
    ],
    "Pune": [
      { name: "Koregaon Park", address: "North Main Road, KP", phone: "9555-515-515", hours: "11 AM - 11 PM" }
    ]
  };

  export const customerReviews = [
    {
      id: 1,
      name: "Anjali Sharma",
      location: "Mumbai",
      avatarUrl: "https://picsum.photos/seed/101/40/40",
      rating: 5,
      quote: "The best biryani I've ever had! The handi delivery is a game-changer. It arrived steaming hot and incredibly flavorful."
    },
    {
      id: 2,
      name: "Rohan Gupta",
      location: "Delhi",
      avatarUrl: "https://picsum.photos/seed/102/40/40",
      rating: 5,
      quote: "Authentic dum pukht taste. You can tell they use quality ingredients. The Lucknowi biryani is my absolute favorite."
    },
    {
      id: 3,
      name: "Priya Singh",
      location: "Bangalore",
      avatarUrl: "https://picsum.photos/seed/103/40/40",
      rating: 4,
      quote: "Great portions and fantastic packaging. The vegetarian biryani was surprisingly delicious and full of fresh veggies."
    },
    {
      id: 4,
      name: "Vikram Mehta",
      location: "Pune",
      avatarUrl: "https://picsum.photos/seed/104/40/40",
      rating: 5,
      quote: "Biryani by Kilo is my go-to for party orders. Consistent quality and always a crowd-pleaser. Highly recommended!"
    },
    {
        id: 5,
        name: "Sana Khan",
        location: "Hyderabad",
        avatarUrl: "https://picsum.photos/seed/105/40/40",
        rating: 5,
        quote: "As someone from Hyderabad, I'm picky about my biryani. This place nails it. The Hyderabadi biryani is perfectly spiced."
    },
    {
        id: 6,
        name: "Arjun Desai",
        location: "Mumbai",
        avatarUrl: "https://picsum.photos/seed/106/40/40",
        rating: 4,
        quote: "The Kolkata biryani with the potato and egg is pure comfort food. It reminds me of home. Keep up the great work!"
    }
  ];

  export const faqs = [
    {
      question: "What makes Biryani By Kilo different?",
      answer: "We are the only biryani brand in India that cooks each biryani in individual, sealed handis using the traditional dum pukht method. This ensures unmatched freshness, flavor, and authenticity in every order."
    },
    {
      question: "How is the biryani delivered?",
      answer: "Your biryani is delivered in the very same handi it was cooked in. The handi is placed in a reusable bag with a small angeethi (portable stove) and candles to keep it hot until you are ready to eat."
    },
    {
      question: "Do you cater for large events/parties?",
      answer: "Absolutely! We offer bulk ordering options for parties, corporate events, and gatherings. Please contact our customer support for catering inquiries."
    },
    {
      question: "What are your delivery areas?",
      answer: "We deliver across all major cities in India, including Delhi NCR, Mumbai, Bangalore, Pune, and more. You can check for serviceability in your area on our app or website."
    },
    {
      question: "Can I customize my biryani spice level?",
      answer: "Our biryanis are prepared with a standardized, authentic recipe that is mildly spiced to suit most palates. Currently, we do not offer spice level customization to maintain authenticity."
    },
    {
      question: "How do you ensure freshness?",
      answer: "We start cooking your biryani only after you place your order. Nothing is pre-cooked. This, combined with our sealed handi cooking, guarantees you receive the freshest possible meal."
    }
  ];
