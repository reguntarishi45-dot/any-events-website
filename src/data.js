export const business = {
  name: "A'nY EVENTS",
  googleName: "A'nY Event planner",
  tagline: 'We Make Every Celebration Special.',
  statement: 'The Art of Extraordinary Experiences.',
  bio: 'Dream it, We plan it, You enjoy it. Serving all over Hyderabad.',
  phone: '+91 93982 33981',
  phoneRaw: '919398233981',
  partnerPhone: '+91 83743 65631',
  partnerPhoneRaw: '918374365631',
  whatsapp: '919398233981',
  email: 'huzayn8686@gmail.com',
  hours: 'Mon – Sun · 9:30 AM – 9:00 PM',
  address: 'Al Hasnath Colony, Toli Chowki, Hyderabad, Telangana 500008, India',
  plusCode: '9CXC+6F Hyderabad, Telangana',
  coordinates: { lat: 17.3981097, lng: 78.4212187 },
  mapsUrl: "https://www.google.com/maps/place/A'nY+Event+planner/@17.3981097,78.4186438,17z/data=!4m16!1m9!3m8!1s0x3bcb97e3abe88649:0x7516a4a3a4958cd!2sA'nY+Event+planner!8m2!3d17.3981097!4d78.4212187!9m1!1b1!16s%2Fg%2F11zy2zv7j1!3m5!1s0x3bcb97e3abe88649:0x7516a4a3a4958cd!8m2!3d17.3981097!4d78.4212187!16s%2Fg%2F11zy2zv7j1?entry=ttu",
  mapsEmbedUrl: 'https://maps.google.com/maps?q=A%27nY%20Event%20planner%2C%20Al%20Hasnath%20Colony%2C%20Toli%20Chowki%2C%20Hyderabad%2C%20Telangana%20500008&ll=17.3981097,78.4212187&z=16&output=embed',
  addressConfirmed: true,
  googleRating: 5.0,
  googleReviewCount: 6,
  leadership: ['Asif Hussain (@asif_huzayn)', 'Yousuf (@m4yousuf_official)'],
  socials: {
    instagram: 'https://www.instagram.com/ayevents_20/',
    instagramHandle: '@ayevents_20',
    youtube: 'https://www.youtube.com/@AnYEventsHyderabad',
    youtubeHandle: '@AnYEventsHyderabad',
  },
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || '',
};

export const budgetOptions = [
  'Essential Decor Setup (Under ₹50,000)',
  'Curated Theme Celebration (₹50,000 – ₹1.5 Lakh)',
  'Signature Stage & Floral Experience (₹1.5 – ₹3 Lakh)',
  'Grand Wedding / Full Production (₹3 – ₹5 Lakh)',
  'Bespoke Luxury Production (₹5 Lakh+)',
  'Priority-Based Custom Quote — Discuss with Planner',
];

export const priorityOptions = [
  'Stage & Theme Decoration',
  'Floral Styling & Entrances',
  'Complete Event Management',
  'Lighting, Sound & Entertainment',
  'Food Catering Services',
  'Budget-Optimised Package',
];

export const services = [
  ['Birthday Party Celebrations','A joyful setting shaped around the person and the moment.','birthday-display.jpg','Birthdays'],
  ['Engagements & Weddings','A considered celebration, from the first gathering to the wedding day.','wedding-stage.jpg','Weddings'],
  ['Haldi & Mehendi Functions','Colour, florals and thoughtful details for pre-wedding traditions.','haldi-mehendi.jpg','Haldi & Mehendi'],
  ['Baby Showers & Naming Ceremonies','A warm welcome for a little one, brought to life with care.','baby-shower.jpg','Celebrations'],
  ['Anniversaries & Private Parties','Personal celebrations made special through atmosphere and detail.','garden-stage.jpg','Celebrations'],
  ['Corporate & Social Events','Event planning and presentation for professional and community occasions.','corporate-events.jpg','Celebrations'],
  ['Stage & Theme Decorations','A distinctive focal point that carries your chosen theme through the room.','lotus-stage.jpg','Decorations'],
  ['Lighting, Sound & Entertainment','Lighting, sound and entertainment brought together for the occasion.','lighting-entertainment.jpg','Decorations'],
  ['Floral & Premium Decor Setups','Layered flowers and considered decor for a memorable setting.','floral-celebration.jpg','Floral & Stage'],
  ['Complete Event Planning','Support bringing the details together from concept to execution.','white-chandelier-stage.jpg','Celebrations'],
  ['Food Catering Services','Catering as part of a well-considered celebration experience.','catering-services.jpg','Celebrations'],
].map(([title, description, image, category], index) => ({ id: `service-${index + 1}`, title, description, image: `/assets/${image}`, category }));

export const gallery = [
  { id:'wedding', image:'/assets/wedding-stage.jpg', category:'Weddings', alt:'Elegant wedding stage with floral arrangements, gold drapes and seating', caption:'Wedding stage · supplied event photograph' },
  { id:'garden', image:'/assets/garden-stage.jpg', category:'Decorations', alt:'Garden celebration stage with flowers and warm lighting', caption:'Garden celebration · supplied event photograph' },
  { id:'floral', image:'/assets/floral-celebration.jpg', category:'Floral & Stage', alt:'Overhead view of a pastel floral event installation', caption:'Floral installation · supplied event photograph' },
  { id:'lotus', image:'/assets/lotus-stage.jpg', category:'Floral & Stage', alt:'Lotus inspired white and burgundy stage backdrop', caption:'Lotus stage · supplied event photograph' },
  { id:'birthday', image:'/assets/birthday-display.jpg', category:'Birthdays', alt:'Red and black birthday backdrop with balloon installation', caption:'Birthday display · supplied event photograph' },
];

export const reels = [
  {
    id: 'reel-garden',
    tag: '01 · GARDEN STAGE',
    title: 'Twilight Drapery & Chandeliers',
    subtitle: 'Fairy-light canopy and white floral aisle along the evening lawn',
    serviceTitle: 'Floral & Premium Decor Setups',
    src: '/assets/WhatsApp%20Video%202026-12-09%20at%205.33.28%20PM.mp4',
  },
  {
    id: 'reel-tunnel',
    tag: '02 · GRAND ENTRANCE',
    title: 'Fairy-Light Tunnel Walkway',
    subtitle: 'Luminous golden-white canopy corridor welcoming every guest',
    serviceTitle: 'Lighting, Sound & Entertainment',
    src: '/assets/WhatsApp%20Video%202026-12-09%20at%208.20.16%20PM.mp4',
  },
  {
    id: 'reel-arches',
    tag: '03 · SIGNATURE STAGE',
    title: 'White Floral Arches & Glow',
    subtitle: 'Sculpted petal arches with ambient backlit stage seating',
    serviceTitle: 'Stage & Theme Decorations',
    src: '/assets/WhatsApp%20Video%202026-12-09%20at%205.33.25%20PM.mp4',
  },
  {
    id: 'reel-reception',
    tag: '04 · GRAND RECEPTION',
    title: 'Ivory, Crimson & Gold Production',
    subtitle: 'Layered ceiling florals and heirloom reception stage styling',
    serviceTitle: 'Engagements & Weddings',
    src: '/assets/WhatsApp%20Video%202026-12-09%20at%205.33.29%20PM.mp4',
  },
  {
    id: 'reel-birthday',
    tag: '05 · BIRTHDAY CELEBRATION',
    title: 'Butterfly Ring & Balloon Stage',
    subtitle: 'Lavender pearl balloon arch framed with warm glowing trees',
    serviceTitle: 'Birthday Party Celebrations',
    src: '/assets/WhatsApp%20Video%202026-12-09%20at%208.21.37%20PM.mp4',
  },
];

export const navLinks = [
  ['Home','/'],['About Us','/about'],['Services','/services'],['Our Work','/portfolio'],
  ['Our Difference','/difference'],['Testimonials','/testimonials'],['Book Your Event','/book'],['Contact Us','/contact'],
];

export const testimonials = [
  {
    id: 'gm-1',
    author: 'Mohammed Jawad',
    meta: '2 Google reviews',
    rating: 5,
    date: '2 months ago',
    source: 'Google Maps',
    text: 'I had a great experience with Any Events. Their team was professional, creative, and very well organized from planning to execution. They understood our requirements clearly and managed the decorations, setup, and overall event beautifully. The service was smooth, timely, and hassle-free, and the final result was even better than expected. Their attention to detail and commitment to customer satisfaction really stood out. Highly recommended for anyone looking for reliable and professional event planning and decoration services. Thank you, Any Events, for making the occasion special and memorable!',
  },
  {
    id: 'gm-2',
    author: 'Mirza Siraj',
    meta: '3 Google reviews',
    rating: 5,
    date: 'a month ago',
    source: 'Google Maps',
    text: 'Excellent wedding decoration and very good management. Special appreciation to CEO Mr. Asif Hussain for his excellent coordination and professionalism. Highly recommended!',
  },
  {
    id: 'gm-3',
    author: 'Nabeela Juveriya',
    meta: '1 Google review',
    rating: 5,
    date: '2 months ago',
    source: 'Google Maps',
    text: 'Absolutely loved the beautiful decorations and the overall setup! Everything is so elegant and perfectly arranged. The service, coordination, and management were excellent, making everything feel smooth and well organized. Truly a highly recommended',
  },
  {
    id: 'gm-4',
    author: 'Faraz Ali',
    meta: '2 Google reviews',
    rating: 5,
    date: '2 months ago',
    source: 'Google Maps',
    text: 'The service & decoration is fabulous',
  },
  {
    id: 'gm-5',
    author: 'Mr mohammed Anas Khilji',
    meta: '3 Google reviews · 1 photo',
    rating: 5,
    date: '2 months ago',
    source: 'Google Maps',
    text: 'Excellent service',
  },
  {
    id: 'gm-6',
    author: 'Mahmooda Fatima',
    meta: 'Google Local Reviewer',
    rating: 5,
    date: '2 months ago',
    source: 'Google Maps',
    text: '5-star rating shared on Google Maps.',
    ratingOnly: true,
  },
];
