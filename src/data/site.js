// All business content lives here, so text can be edited without touching components.

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const company = {
  name: 'Vinayak Relocation',
  legalName: 'Vinayak Relocation Packers and Movers',
  group: 'VRPM Group',
  tagline: 'Your trusted partner for stress-free relocation in Indore and across India.',
  phones: [
    { label: '+91 94799 43007', href: 'tel:+919479943007' },
    { label: '+91 96690 05525', href: 'tel:+919669005525' },
    { label: '+91 95223 28559', href: 'tel:+919522328559' },
  ],
  whatsapp: '919479943007',
  email: 'vinayakrelocation85@gmail.com',
  address: '25, Block-C, Brij Vihar, Rau, Indore, Madhya Pradesh 453331',
  shortAddress: 'Rau, Indore, MP 453331',
  hours: 'Open 24 hours, 7 days a week',
  years: '12+',
  mapEmbed: 'https://www.google.com/maps?q=Vinayak+Relocation,+25+Block-C,+Brij+Vihar,+Rau,+Indore,+Madhya+Pradesh+453331&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Vinayak+Relocation,+25+Block-C,+Brij+Vihar,+Rau,+Indore,+Madhya+Pradesh+453331',
  googleReviews: 'https://www.google.com/maps?cid=14023852938170083893',
};

export const services = [
  {
    slug: 'household-shifting',
    title: 'Household Shifting',
    nav: 'Household shifting',
    icon: 'home',
    image: 'office.jpg',
    short:
      'Furniture, kitchenware, appliances and personal items, packed room by room. Glassware, crockery and electronics get specialised wrapping.',
    intro:
      'Moving home is personal. Our trained crew packs every room with care, protects fragile and valuable items with specialised wrapping, and reassembles your furniture at the new place so you can settle in fast.',
    features: [
      'Room-by-room packing of furniture, kitchenware, appliances and personal items',
      'Specialised wrapping for glassware, crockery and electronics',
      'Dismantling and reassembly of beds, wardrobes and modular kitchens',
      'Labelled cartons for quick, organised unpacking',
      'Local shifting within Indore and interstate moves across India',
    ],
    ideal: ['1 RK to 4 BHK homes', 'Independent houses and villas', 'Rented flats and PG moves'],
  },
  {
    slug: 'office-relocation',
    title: 'Office Relocation',
    nav: 'Office relocation',
    icon: 'office',
    image: 'office-cabin.png',
    short:
      'IT equipment, server rooms, workstations and confidential files. Cables and peripherals are tagged, and we move after hours or on weekends.',
    intro:
      'Every hour of downtime costs your business. We plan your office move around your schedule, often after hours or over a weekend, so your team is back at work on Monday morning.',
    features: [
      'Safe handling of IT equipment, servers and workstations',
      'Cable management and peripheral tagging for fast setup',
      'Secure, data-safe handling of confidential files',
      'After-hours and weekend moves to avoid disruption',
      'A dedicated relationship manager coordinating every step',
    ],
    ideal: ['Corporate offices', 'Shops and showrooms', 'Clinics, banks and institutions'],
  },
  {
    slug: 'vehicle-transport',
    title: 'Car & Bike Transport',
    nav: 'Car & bike transport',
    icon: 'car',
    image: 'vehicle.jpg',
    short:
      'Enclosed carriers, a pre-inspection report of scratches and mileage, full insurance and real-time tracking to major cities.',
    intro:
      'Your vehicle travels in an enclosed carrier, fully insured and tracked in real time. A pre-inspection report records its condition before pickup, so delivery is transparent.',
    features: [
      'Car and bike transport in enclosed carriers',
      'Pre-inspection report documenting scratches and mileage',
      'Full insurance coverage during transit',
      'Real-time GPS tracking',
      'Door-to-door service to major Indian cities',
    ],
    ideal: ['Cars, SUVs and luxury vehicles', 'Bikes and scooters', 'Transfers and relocations'],
  },
  {
    slug: 'warehousing-storage',
    title: 'Warehousing & Storage',
    nav: 'Warehousing & storage',
    icon: 'box',
    image: 'warehouse.jpg',
    short:
      'Short or long-term storage in Rau. Pest-free, weatherproof, with 24/7 CCTV, fire suppression and moisture control.',
    intro:
      'Need time between homes, or space for commercial stock? Our secure storage facility in Rau, Indore keeps your goods safe for days, weeks or months.',
    features: [
      'Short-term and long-term storage options',
      'Pest-free, weatherproof facility',
      '24/7 security surveillance',
      'Fire suppression and moisture control',
      'Organised racking for easy retrieval',
    ],
    ideal: ['Home renovations', 'Delayed possession', 'Commercial stock and inventory'],
  },
  {
    slug: 'logistics-cargo',
    title: 'Logistics & Cargo',
    nav: 'Logistics & cargo',
    icon: 'truck',
    image: 'cargo.jpg',
    short: 'Pan-India part-load and full-load consignments, with proof of delivery and regular status updates.',
    intro:
      'Dependable movement of commercial goods and bulk consignments across India, with part-load and full-load options to suit your volume and budget.',
    features: [
      'Pan-India commercial goods transport',
      'Part-load (PTL) and full-load (FTL) options',
      'Bulk consignment handling',
      'Proof of delivery on every shipment',
      'Regular status updates until delivery',
    ],
    ideal: ['Manufacturers and traders', 'E-commerce sellers', 'Distributors'],
  },
  {
    slug: 'industrial-shifting',
    title: 'Industrial Machinery',
    nav: 'Industrial machinery',
    icon: 'factory',
    image: 'industrial.jpg',
    short: 'Heavy machinery and full plant relocation, using cranes, hydraulic jacks, custom crates and trained technical staff.',
    intro:
      'Heavy equipment needs the right tools and people who know how to use them. We plan and run machinery and plant moves for the industrial belt around Indore and Pithampur.',
    features: [
      'Heavy machinery and factory equipment shifting',
      'Complete plant relocation',
      'Cranes and hydraulic jacks for lifting',
      'Custom crates and pallets',
      'Trained technical staff on every job',
    ],
    ideal: ['Factories and plants', 'Pithampur industrial area', 'Workshops and warehouses'],
  },
];

export const process = [
  { icon: 'clipboard', title: 'Free survey', text: 'We visit or video-call to assess your goods and access.' },
  { icon: 'file', title: 'Written quote', text: 'A clear, itemised quotation with no hidden charges.' },
  { icon: 'box', title: 'Expert packing', text: 'Multi-layer packing with bubble wrap, foam and cartons.' },
  { icon: 'gps', title: 'Tracked transit', text: 'Insured and GPS-tracked all the way to your door.' },
  { icon: 'key', title: 'Unpack & handover', text: 'Reassembly, placement, and a checklist you sign off.' },
];

export const whyUs = [
  { icon: 'shield', title: '100% safe & secure', text: 'Premium multi-layer packing and insured transit on every move.' },
  { icon: 'gps', title: 'On-time delivery', text: 'Committed pickup and delivery dates, backed by GPS tracking.' },
  { icon: 'rupee', title: 'Transparent pricing', text: 'Written quotes before the move. No last-minute surprises.' },
  { icon: 'headset', title: 'Dedicated support', text: 'A relationship manager for every move, available round the clock.' },
];

export const promises = [
  'Verified, background-checked staff',
  'Premium multi-layer packing materials',
  'Real-time GPS shipment tracking',
  'Comprehensive transit insurance',
  'Dedicated relationship manager',
];

export const areas = [
  'Vijay Nagar', 'Palasia', 'Saket Nagar', 'Bhawarkua', 'Anoop Nagar', 'Mahalaxmi Nagar', 'Banganga',
  'Chandan Nagar', 'Tejaji Nagar', 'Nipania', 'Super Corridor', 'Sudama Nagar', 'AB Road', 'Bypass Road', 'Bhopal',
  'Dewas Road', 'Ujjain Road', 'Khandwa Road', 'Pithampur', 'Mhow',
];

export const recognition = [
  { src: 'awards.jpg', caption: 'Our award shelf, including the Times Group Best Service Award', label: 'Awards & trophies' },
  { src: 'cert-aipmf.jpg', caption: 'Associate Member, All India Packers & Movers Federation (2026)', label: 'AIPMF member 2026' },
  { src: 'cert-logisticmart.jpg', caption: 'Certificate of Appreciation from LogisticMart (2025)', label: 'LogisticMart 2025', portrait: true },
  { src: 'brand-banner.jpg', caption: 'Vinayak Relocation Packers & Movers', label: 'Our brand' },
  { src: 'WhatsApp Image 2026-12-07 at 1.44.43 PM.jpeg', caption: 'Vinayak Relocation awards and trophies', label: 'Awards & trophies' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.19 PM (2).jpeg', caption: 'Flipkart certificate of participation, 2024–2025', label: 'Flipkart certificate 2024–25' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.20 PM (2).jpeg', caption: 'Member certificate from Bharat Truck and Transport Welfare Association', label: 'Transport association member', portrait: true },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.21 PM (1).jpeg', caption: 'Certificate presented to Vinayak Relocation Packers and Movers', label: 'Certificate of recognition' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.21 PM (2).jpeg', caption: 'Akhil Bharatiya Transport Association membership card', label: 'Transport association ID' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.21 PM (3).jpeg', caption: 'ISO 9001:2015 certificate', label: 'ISO 9001:2015 certificate', portrait: true },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.21 PM.jpeg', caption: 'Certificate of achievement from Global Industries', label: 'Global Industries certificate', portrait: true },
];

export const projectPhotos = [
  { src: 'WhatsApp Image 2026-12-07 at 1.46.06 PM (1).jpeg', caption: 'Motorcycle protected with wrapping before transport', label: 'Bike packing' },
  { src: 'WhatsApp Image 2026-12-07 at 1.46.06 PM (2).jpeg', caption: 'Wrapped motorcycle prepared for transport', label: 'Ready for transport', portrait: true },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.18 PM (1).jpeg', caption: 'Two-wheelers secured with protective wrapping', label: 'Protected two-wheelers' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.18 PM (2).jpeg', caption: 'Motorcycle wrapped for a move', label: 'Motorcycle move', portrait: true },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.20 PM (3).jpeg', caption: 'Family and moving team together at home', label: 'Home move' },
];

export const companyPhotos = [
  { src: 'WhatsApp Image 2026-12-07 at 1.44.26 PM.jpeg', caption: 'Vinayak Relocation company and service information', label: 'Company profile' },
  { src: 'WhatsApp Image 2026-12-07 at 1.45.36 PM (1).jpeg', caption: 'Vinayak Relocation household moving services', label: 'Moving services' },
  { src: 'WhatsApp Image 2026-12-07 at 1.45.36 PM (2).jpeg', caption: 'Vinayak Relocation office signage', label: 'Office signage' },
  { src: 'WhatsApp Image 2026-12-07 at 1.45.36 PM.jpeg', caption: 'Vinayak Relocation routes and service information', label: 'Service routes' },
  { src: 'WhatsApp Image 2026-12-07 at 1.46.06 PM.jpeg', caption: 'Vinayak Relocation team meeting', label: 'Team' },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.19 PM (3).jpeg', caption: 'Vinayak Relocation representative at an industry event', label: 'Industry event', portrait: true },
  { src: 'WhatsApp Image 2026-12-07 at 1.51.20 PM.jpeg', caption: 'Vinayak Relocation team profile', label: 'Team profile', portrait: true, contain: true },
];

export const reviews = [
  {
    name: 'Nitesh Karma',
    meta: 'Google review · 2 months ago',
    rating: 5,
    text: 'I would like to express my sincere appreciation for the excellent service provided during the relocation of materials from Surat to Indore. The entire process was handled with professionalism, efficiency, and care. Timely delivery, safe handling, and clear communication throughout the process made the experience seamless and stress-free.',
  },
  {
    name: 'Rahul Rao',
    meta: 'Local Guide · Google review · 6 months ago',
    rating: 5,
    text: 'I recently shifted my household items locally with Vinayak Relocation - Packers and Movers, and the entire experience was excellent. The team was very professional, punctual, and handled all the packing and moving work with great care. Every item was packed properly, and the shifting process was smooth and hassle-free.',
  },
  {
    name: 'Amitabha Das',
    meta: 'Google review · 1 month ago',
    rating: 5,
    text: 'Excellently packed and moved by Vinayak Relocation Packers and Movers, Indore to Secunderabad. Good and prompt communication and support by WhatsApp done by Vinayak, Indore. I wish them best of luck in future.',
  },
  {
    name: 'Jitendra Sisodiya',
    meta: 'Google review · 1 month ago',
    rating: 5,
    text: 'Thank you for providing experienced staff and ensuring that all our household belongings were unloaded safely. We appreciate your care and support.',
  },
  {
    name: 'Swastik Mishra',
    meta: 'Local Guide · Google review · 4 months ago',
    rating: 3,
    text: 'I recently booked Vinayak Packers and Movers for relocation from Indore to Bhubaneswar. Their pricing was reasonable and they delivered exactly on time. Unfortunately, the handling of some items needed improvement; a bike mirror went missing and the refrigerator wheel broke during transit.',
  },
];

export const faqs = [
  {
    q: 'How much do packers and movers charge in Indore?',
    a: 'Local shifting within Indore typically starts from ₹3,000, depending on the volume of goods, distance and floor access. Interstate pricing depends on the destination. Request a free survey for an exact written quote.',
  },
  {
    q: 'Do you provide packing materials?',
    a: 'Yes. We use bubble wrap, corrugated sheets, stretch film, foam padding and strong cartons, all included in our standard packages.',
  },
  {
    q: 'Are my goods insured during the move?',
    a: 'Yes. We provide comprehensive transit insurance, and you receive the documentation before the move begins.',
  },
  {
    q: 'How early should I book?',
    a: 'Book 3 to 5 days ahead for local moves and 7 to 10 days ahead for interstate moves. Book earlier around month-ends and festive seasons.',
  },
  {
    q: 'Do you serve areas outside Rau, Indore?',
    a: 'Yes. We cover every locality in Indore, nearby towns like Pithampur, Mhow and Dewas, and moves to all major cities across India.',
  },
];

export const ticker = [
  'AIPMF Associate Member 2026',
  'Times Group Best Service Award',
  'LogisticMart Appreciation 2025',
  'Verified & background-checked staff',
  'Comprehensive transit insurance',
  'Pan-India network',
];

export const serviceOptions = [...services.map((s) => s.title), 'Other'];
