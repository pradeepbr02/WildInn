export const DESTINATIONS = [
  {
    id: 'kabini',
    name: 'Kabini',
    pageTitle: 'Kabini Safari Packages near Nagarahole, Karnataka',
    description: 'Compare three overnight Kabini safari packages with Wild Inn near Nagarahole National Park. See prices, meals and which trips include a morning safari.',
    planningNote: 'All three Kabini trips include an overnight stay, meals and an afternoon safari. Choose the Kabini Retreat for a quiet morning after breakfast. The Wildlife Tour and Romantic Wild add a second safari before breakfast.',
    region: 'Karnataka',
    heroImage: '/img/pexels-roshanravi-35170201.webp',
    imagePosition: 'object-[center_18%] sm:object-[center_12%]',
    packages: [
      {
        name: 'Resort Stay - Romantic Wild',
        duration: '2 Days • 1 Night',
        price: '₹40,000',
        unit: 'Per Couple',
        highlights: ['Luxury Stay', '2 Safaris', 'All Meals'],
        images: [] as string[],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: '6:30 – 9:30 AM', activity: 'Morning safari' },
              { time: '10:00 AM', activity: 'Breakfast' },
              { time: '11:00 AM', activity: 'Check-out' }
            ]
          }
        ]
      },
      {
        name: 'Kabini Wildlife Tour',
        duration: '2 Days • 1 Night',
        price: '₹11,999',
        unit: 'Per Head',
        highlights: ['Stay Included', '2 Safaris', 'Nature Walk', 'Meals Included'],
        images: [] as string[],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: '6:30 – 9:30 AM', activity: 'Morning safari' },
              { time: '10:00 AM', activity: 'Breakfast' },
              { time: '11:00 AM', activity: 'Check-out' }
            ]
          }
        ]
      },
      {
        name: 'Kabini Retreat',
        duration: '2 Days • 1 Night',
        price: '₹8,999',
        unit: 'Per Head',
        highlights: ['Stay', '1 Safari', 'Nature Walk', 'Meals'],
        images: [] as string[],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: 'Morning', activity: 'After breakfast, check-out at 11:00 AM' }
            ]
          }
        ]
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534145946892-747cc15db999?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80'
    ],
    bestMonths: [3, 4, 5, 10, 11, 12]
  },
  {
    id: 'bandipur',
    name: 'Bandipur',
    description: "Experience the magical forests of Bandipur National Park. Known for its thriving population of tigers, leopards, and large herds of Indian elephants.",
    heroImage: '/img/pexels-sachin-nihcas-1318516-6502591.webp',
    imagePosition: 'object-[center_35%] sm:object-[center_30%]',
    packages: [
      {
        name: 'Romantic Retreat',
        duration: '2 Days • 1 Night',
        price: '₹19,999',
        unit: 'Per Couple',
        highlights: ['Luxury Resort', 'Safaris', 'All Meals', 'Scenic Views'],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: '6:30 – 9:30 AM', activity: 'Morning safari' },
              { time: '10:00 AM', activity: 'Breakfast' },
              { time: '11:00 AM', activity: 'Check-out' }
            ]
          }
        ]
      },
      {
        name: 'Bandipur Wildlife Tour',
        duration: '2 Days • 1 Night',
        price: '₹12,000',
        unit: 'Per Head',
        highlights: ['Stay Included', '2 Safaris', 'Nature Walk', 'Meals Included'],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: '6:30 – 9:30 AM', activity: 'Morning safari' },
              { time: '10:00 AM', activity: 'Breakfast' },
              { time: '11:00 AM', activity: 'Check-out' }
            ]
          }
        ]
      },
      {
        name: 'Bandipur Retreat',
        duration: '2 Days • 1 Night',
        price: '₹8,999',
        unit: 'Per Head',
        highlights: ['Stay', '1 Safari', 'Nature Walk', 'Meals'],
        itinerary: [
          {
            day: 'Day 1',
            schedule: [
              { time: '12:00 PM', activity: 'Check-in' },
              { time: '1:00 PM', activity: 'Lunch' },
              { time: '2:00 PM', activity: 'Leave for safari' },
              { time: '2:30 PM', activity: 'Reach safari point' },
              { time: '3:00 PM', activity: 'Safari starts' },
              { time: '6:00 PM', activity: 'Safari ends' },
              { time: '6:30 PM', activity: 'Back to stay' },
              { time: '7:00 PM', activity: 'Campfire' },
              { time: '8:30 PM', activity: 'Dinner' }
            ]
          },
          {
            day: 'Day 2',
            schedule: [
              { time: 'Morning', activity: 'After breakfast, check-out at 11:00 AM' }
            ]
          }
        ]
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618773928120-2c14f2932b13?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547970894-3f8ae3615968?auto=format&fit=crop&w=800&q=80'
    ],
    bestMonths: [3, 4, 5, 10, 11, 12]
  },
  {
    id: 'masinagudi',
    name: 'Masinagudi & Mudumalai',
    pageTitle: 'Masinagudi Stay near Mudumalai Tiger Reserve',
    region: 'Tamil Nadu',
    description: 'Plan a two-day Masinagudi stay near Mudumalai Tiger Reserve in Tamil Nadu. See what the Wild Inn retreat includes and how to plan a separate forest safari.',
    planningNote: 'Spend a night in Masinagudi in the foothills of the Nilgiris. The retreat includes meals, a nature walk and mountain views. Allow extra time if you plan a separate visit to Mudumalai Tiger Reserve.',
    heroImage: '/img/pexels-samirusandeepa-38147409.webp',
    imagePosition: 'object-[center_10%]',
    packages: [
      {
        name: 'Retreat',
        duration: '2 Days • 1 Night',
        price: '₹4,999',
        unit: 'Per Head',
        highlights: ['Stay', 'Nature Walk', 'Meals', 'Mountain Views']
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534145946892-747cc15db999?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    ],
    bestMonths: [1, 2, 3, 4, 10, 11, 12]
  },
  {
    id: 'bhadra',
    name: 'Bhadra Tiger Reserve',
    description: "Evergreen forests of the central Western Ghats around the Bhadra reservoir — tigers, leopards, and large herds of gaur and elephant across one of India's best-recovered habitats.",
    heroImage: '/img/hero-bhadra.webp',
    imagePosition: 'object-[12%_40%] sm:object-[35%_38%]',
    packages: [
      {
        name: 'Retreat',
        duration: '2 Days • 1 Night',
        price: '₹7,499',
        unit: 'Per Head',
        highlights: ['Stay', '1 Safari', 'Nature Walk', 'Meals']
      },
      {
        name: 'Wildlife Tour',
        duration: '2 Days • 1 Night',
        price: '₹8,999',
        unit: 'Per Head',
        highlights: ['Stay Included', '2 Safaris', 'Nature Walk', 'Meals Included']
      }
    ],
    gallery: [],
    bestMonths: [1, 2, 3, 10, 11, 12]
  },
  {
    id: 'periyar',
    name: 'Periyar Tiger Reserve',
    description: "Kerala's most celebrated reserve, where elephant herds and gaur come down to Periyar Lake and boat safaris drift through drowned forest at first light.",
    heroImage: '/img/hero-periyar.webp',
    imagePosition: 'object-[55%_42%] sm:object-[58%_28%]',
    packages: [
      {
        name: 'Romantic Wild',
        duration: '2 Days • 1 Night',
        price: '₹17,000',
        unit: 'Per Couple',
        highlights: ['Luxury Resort', 'Boat Safari', 'Guided Trek', 'All Meals']
      },
      {
        name: 'Retreat',
        duration: '2 Days • 1 Night',
        price: '₹7,499',
        unit: 'Per Head',
        highlights: ['Stay', '1 Safari', 'Nature Walk', 'Meals']
      }
    ],
    gallery: [],
    bestMonths: [1, 2, 3, 4, 9, 10, 11, 12]
  },
  {
    id: 'thekkady-gavi',
    name: 'Thekkady & Gavi',
    description: "The spice-hill gateway to Periyar paired with Gavi's misty grasslands — Nilgiri tahr, lion-tailed macaque, and guided treks through cardamom country.",
    heroImage: '/img/pexels-sachin-nihcas-1318516-7594669.webp',
    imagePosition: 'object-center',
    packages: [
      {
        name: 'Romantic Wild',
        duration: '2 Days • 1 Night',
        price: '₹17,000',
        unit: 'Per Couple',
        highlights: ['Luxury Resort', 'Gavi Day Trip', 'Spice Plantation Visit', 'All Meals']
      },
      {
        name: 'Retreat',
        duration: '2 Days • 1 Night',
        price: '₹7,499',
        unit: 'Per Head',
        highlights: ['Stay', 'Guided Trek', 'Nature Walk', 'Meals']
      }
    ],
    gallery: [],
    bestMonths: [1, 2, 3, 4, 9, 10, 11, 12]
  },
  {
    id: 'masai-mara',
    name: 'Masai Mara, Kenya',
    description: "Our first journey beyond South India — six nights across Nairobi, the Masai Mara, Lake Naivasha and Amboseli, chasing the great migration and Africa's iconic big cats across the open savannah.",
    heroImage: '/masai-mara.webp',
    imagePosition: 'object-[60%_38%] sm:object-[center_42%]',
    packages: [
      {
        name: 'Kenya Safari — Nairobi, Masai Mara, Naivasha & Amboseli',
        duration: '7 Days • 6 Nights',
        price: '₹2,62,150',
        unit: 'Per Head',
        highlights: ['Fixed Departure: 26 Dec – 02 Jan', 'Excl. International Flights', 'Incl. 5% GST + 2% TDS', '4 Parks & Reserves', '18 Meals Included', 'Game Drives & Lake Naivasha Boat Ride'],
        images: [] as string[],
        itinerary: [
          {
            day: 'Day 1 — 26 Dec: Arrival in Nairobi',
            schedule: [
              { time: '—', activity: 'Arrive at Jomo Kenyatta International Airport (JKIA), transfer to hotel' },
              { time: '—', activity: 'Rest of the day at leisure' },
              { time: '7:30 PM', activity: 'Dinner at the hotel' },
              { time: 'Stay', activity: 'Ibis Styles Hotel (or similar) · Meals: Dinner' }
            ]
          },
          {
            day: 'Day 2 — 27 Dec: Nairobi to Masai Mara',
            schedule: [
              { time: '7:00 AM', activity: 'Breakfast at the hotel' },
              { time: '8:00 AM', activity: 'Depart for Masai Mara National Reserve by road' },
              { time: '1:30 PM', activity: 'Arrival at camp, lunch' },
              { time: '3:30 – 6:00 PM', activity: 'Evening game-viewing safari' },
              { time: '7:30 PM', activity: 'Dinner at the camp' },
              { time: 'Stay', activity: 'Mara Sentrim Camp (or similar) · Meals: B/L/D' }
            ]
          },
          {
            day: 'Day 3 — 28 Dec: Full Day in Masai Mara',
            schedule: [
              { time: '7:00 AM', activity: 'Breakfast at the camp' },
              { time: '8:00 AM', activity: 'Depart with picnic lunches for a full-day game drive (alt: 6:30–8:30 AM morning drive, lunch at camp, 3:30–6:00 PM evening drive)' },
              { time: '7:30 PM', activity: 'Dinner at the camp' },
              { time: 'Stay', activity: 'Mara Sentrim Camp (or similar) · Meals: B/L/D' }
            ]
          },
          {
            day: 'Day 4 — 29 Dec: Masai Mara to Naivasha',
            schedule: [
              { time: '7:00 AM', activity: 'Breakfast in Masai Mara' },
              { time: '8:00 AM', activity: 'Depart for Naivasha' },
              { time: '1:00 PM', activity: 'Arrival at the resort, lunch' },
              { time: '3:30 PM', activity: '1-hour scenic boat ride on Lake Naivasha' },
              { time: '7:30 PM', activity: 'Dinner at the resort' },
              { time: 'Stay', activity: 'Elementaita Sentrim Lodge (or similar) · Meals: B/L/D' }
            ]
          },
          {
            day: 'Day 5 — 30 Dec: Naivasha to Amboseli',
            schedule: [
              { time: '7:00 AM', activity: 'Breakfast at the lodge' },
              { time: '8:00 AM', activity: 'Depart for Amboseli National Park' },
              { time: '2:00 PM', activity: 'Arrival at the lodge, afternoon at leisure' },
              { time: '7:30 PM', activity: 'Dinner at the camp' },
              { time: 'Stay', activity: 'Amboseli Sentrim Camp (or similar) · Meals: B/L/D' }
            ]
          },
          {
            day: 'Day 6 — 31 Dec: Amboseli National Park',
            schedule: [
              { time: '7:00 AM', activity: 'Breakfast at the camp' },
              { time: '8:30 AM – 3:30 PM', activity: 'Full-day safari in Amboseli National Park with packed lunches' },
              { time: '7:30 PM', activity: 'Dinner at the camp' },
              { time: 'Stay', activity: 'Amboseli Sentrim Camp (or similar) · Meals: B/L/D' }
            ]
          },
          {
            day: 'Day 7 — 01 Jan: Departure',
            schedule: [
              { time: '7:30 AM', activity: 'Breakfast at the resort' },
              { time: '8:30 AM', activity: 'Depart for Nairobi' },
              { time: '1:00 PM', activity: 'Lunch at an Indian restaurant' },
              { time: '—', activity: 'Last-minute shopping (time permitting), transfer to JKIA for departure flight' },
              { time: 'Meals', activity: 'Breakfast & Lunch' }
            ]
          }
        ]
      }
    ],
    gallery: [],
    bestMonths: [12, 1]
  },
  {
    id: 'parambikulam',
    name: 'Parambikulam Tiger Reserve',
    description: "A pristine reserve cradled in the Anamalai hills — grizzled giant squirrels, big herds of gaur, and the 450-year-old Kannimara teak, one of the oldest in the world.",
    heroImage: '/img/pexels-isharakasthuriarachchi-18065167.webp',
    imagePosition: 'object-center',
    packages: [
      {
        name: 'Retreat',
        duration: '2 Days • 1 Night',
        price: '₹12,499',
        unit: 'Per Head',
        highlights: ['Forest Stay', 'Safari', 'Bamboo Rafting', 'Meals']
      }
    ],
    gallery: [],
    bestMonths: [1, 2, 3, 4, 9, 10, 11, 12]
  },
  {
    id: 'bandhavgarh',
    name: 'Bandhavgarh National Park',
    description: 'Home to the highest density of tigers in the world.',
    heroImage: '/img/pexels-leon-aschemann-734730704-27834731.webp',
    imagePosition: 'object-center',
    region: 'Madhya Pradesh',
    packages: [
      {
        name: 'Wildlife Safari',
        duration: 'Itinerary on request',
        price: '₹40,000',
        unit: 'Per Package',
        highlights: ['Tiger tracking']
      }
    ]
  },
  {
    id: 'pench',
    name: 'Pench Tiger Reserve',
    description: "The real Jungle Book landscape, alive with tigers and elephant herds.",
    heroImage: '/img/pexels-roopsarkar-11094477-1.webp',
    imagePosition: 'object-center',
    region: 'Central India',
    packages: [
      {
        name: 'Wildlife Safari',
        duration: 'Itinerary on request',
        price: '₹40,000',
        unit: 'Per Package',
        highlights: ['Woodland wildlife']
      }
    ]
  },
  {
    id: 'pilibhit',
    name: 'Pilibhit Tiger Reserve',
    description: 'Terai grasslands and dense sal forests along the Nepal border.',
    heroImage: '/img/pexels-sargaraj-tr-423973759-18602649.webp',
    imagePosition: 'object-center',
    region: 'Uttar Pradesh',
    packages: [
      {
        name: 'Wildlife Safari',
        duration: 'Itinerary on request',
        price: '₹40,000',
        unit: 'Per Package',
        highlights: ['Terai grasslands']
      }
    ]
  },
  {
    id: 'panna',
    name: 'Panna Tiger Reserve',
    description: "A remarkable conservation comeback story along the Ken River.",
    heroImage: '/img/pexels-naturegraphy-wildroar-14695337.webp',
    imagePosition: 'object-center',
    region: 'Madhya Pradesh',
    packages: [
      {
        name: 'Wildlife Safari',
        duration: 'Itinerary on request',
        price: '₹40,000',
        unit: 'Per Package',
        highlights: ['Tiger reserve']
      }
    ]
  },
  {
    id: 'jawai',
    name: 'Jawai',
    description: 'Rocky granite hills and dam-side villages famed for free-roaming leopards.',
    heroImage: '/img/pexels-meghav-27016812.webp',
    imagePosition: 'object-center',
    region: 'Rajasthan',
    packages: [
      {
        name: 'Wildlife Safari',
        duration: 'Itinerary on request',
        price: '₹40,000',
        unit: 'Per Package',
        highlights: ['Leopard country']
      }
    ]
  }
];

export const COMING_SOON = [
  {
    id: 'brt',
    name: 'BRT Tiger Reserve',
    pageTitle: 'BRT Tiger Reserve Safari Guide to BR Hills, Karnataka',
    description: 'Explore BRT Tiger Reserve in the BR Hills of Karnataka, where the Eastern and Western Ghats meet.',
    planningNote: 'The Biligiri Ranganatha Swamy Temple Tiger Reserve lies in Chamarajanagar district. Its wooded slopes and hilltop grasslands are home to elephants, gaur and a wide variety of birds.',
    heroImage: '/img/pexels-leon-aschemann-734730704-27834738.webp',
    imagePosition: 'object-center',
    region: 'Karnataka'
  },
  {
    id: 'anamalai',
    name: 'Anamalai Tiger Reserve',
    description: 'Anamalai Tiger Reserve protects rainforest and hill habitats in the Western Ghats of Tamil Nadu.',
    planningNote: 'The reserve spans parts of Coimbatore and Tiruppur districts. Its forests are home to elephants, gaur and lion-tailed macaques.',
    heroImage: '/img/pexels-leon-aschemann-734730704-29186371.webp',
    imagePosition: 'object-[center_55%]',
    region: 'Tamil Nadu'
  },
];
