// Your shop details. Edit this file and the whole site updates.
// Anything left as '' is left out, or uses general wording.
export const shop = {
  city: 'Chennai', // e.g. 'Bengaluru'
  region: '', // estate or region your beans come from
  roastDay: '', // e.g. 'Tuesday'
  address: 'Mountainview Meadows, Pallavaram, Chennai',
  phone: '+91 80568 62946', // as you want it shown
  whatsapp: '918056862946', // digits only with country code: 91 then the 10-digit number
  gpayNumber: '+91 80568 62946', // shown for paying in GPay
  upiId: 'bbabieunab@oksbi', // makes the QR code, e.g. 'name@okaxis'. In GPay: your photo > Bank accounts > UPI IDs
  email: 'bbabieunab@gmail.com',
  instagram: '', // handle without the @
};

// Small founder section above the footer. Photo: public/founder-pack.webp
export const founder = {
  name: 'Biren Krishnan',
  message: 'BK Coffee is a Chennai coffee brand with one simple idea: roast in small batches, only after you order.',
};

// Set to false once the prices below are yours.
export const samplePrices = true;

export const coffees = [
  {
    name: 'Classic Filter Blend',
    taste: 'Strong and thick, with a caramel finish. Made for milk.',
    price: 320,
    weight: '250 g',
    image: '/classic-filter-blend.webp',
  },
  {
    name: 'House Espresso',
    taste: 'Dark chocolate and roasted nuts, with a heavy body.',
    price: 380,
    weight: '250 g',
    image: '/house-espresso.webp',
  },
  {
    name: 'Single Estate',
    taste: 'Light and gently fruity. Best enjoyed black.',
    price: 450,
    weight: '250 g',
    image: '/single-estate.webp',
  },
];

// Offers: the top strip, the pop-up, the offers section and the order form all use these.
// They show in the preview only. Set offersLive to true once you are happy with the amounts.
export const offersLive = false;
export const offers = {
  first: { percent: 10 }, // first order
  packs: { percent: 15, min: 3 }, // this many packs or more
};
export const showOffers = offersLive || process.env.NODE_ENV !== 'production';

export const grinds = ['Filter coffee powder', 'Whole beans', 'Espresso grind', 'French press grind'];

export const payments = ['GPay / UPI', 'Card', 'Cash on delivery'];

// Real customer reviews only, up to three:
// { stars: 5, title: '', text: '', name: '', city: '' }  (stars, title and city are optional)
export const reviews = [];

// Examples to show the layout while you work on the site (npm run dev).
// They never appear in the built site, and go away once you add a real review.
export const exampleReviews = [
  {
    stars: 5,
    title: "Best filter coffee blend I've had at home!",
    text: 'The Classic Filter Blend has such a rich aroma and smooth caramel finish. It pairs so well with milk. My mornings feel incomplete without a cup of BK Coffee now.',
    name: 'Ananya Sharma',
  },
  {
    stars: 5,
    title: 'Freshly roasted and super fast delivery',
    text: 'You can really tell the beans are freshly roasted the moment you open the bag. The House Espresso gives a thick crema with deep dark chocolate notes. Definitely ordering again!',
    name: 'Karthik Nair',
  },
  {
    stars: 4.5,
    title: 'Clean, fruity, and smooth black coffee',
    text: 'I tried the Single Estate for my morning pour-over, and it has a lovely gentle fruitiness without any bitterness. Great packaging and consistent quality.',
    name: 'Meera Krishnan',
  },
];

// WhatsApp messages. `label` is the button, `message` is what gets typed for the customer.
export const chat = {
  greeting: 'Pick a question. Your message is typed for you.',
  general: 'Hi BK Coffee, I have a question about your coffee.', // every other WhatsApp link
  questions: [
    { label: 'Which coffee suits me?', message: 'Hi BK Coffee, which coffee would suit me?\n\nI like my coffee (strong / light): \nWith milk or black: ' },
    { label: 'Which grind do I need?', message: 'Hi BK Coffee, which grind should I choose?\n\nI make coffee with (filter / machine / French press): ' },
    { label: 'Do you deliver to me?', message: 'Hi BK Coffee, do you deliver to my area?\n\nArea: \nPincode: ' },
    { label: 'I want to order', message: 'Hi BK Coffee, I would like to order:\n\nCoffee: \nGrind: \nPacks: \n\nName: \nAddress: \nPincode: \nPayment (GPay / card / cash): ' },
    { label: 'Where is my order?', message: 'Hi BK Coffee, I would like to check on my order.\n\nName: \nOrdered on: ' },
  ],
};
export const waLink = (message = chat.general) => `https://wa.me/${shop.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const faqs = [
  {
    q: 'How do I order?',
    a: 'Press Order now, choose your coffee, grind and number of packs, and fill in your address. WhatsApp opens with the order typed out. Press send, and we confirm it there.',
  },
  {
    q: 'Which coffee should I choose?',
    a: 'For strong filter coffee with milk, choose Classic Filter Blend. For a heavy, dark chocolate cup, choose House Espresso. If you drink it black and like it light, choose Single Estate.',
  },
  {
    q: 'Which grinds can I choose?',
    a: 'Filter coffee powder, whole beans, espresso grind or French press grind. Choose one when you order and we will grind it just before packing.',
  },
  {
    q: 'How fresh is the coffee?',
    a: 'We roast in small batches after you order, so your pack has not been sitting on a shelf.',
  },
  {
    q: 'How should I store it?',
    a: 'Keep the pack sealed, somewhere cool and dry, away from sunlight. Brew it within a few weeks for the best flavour.',
  },
  {
    q: 'Where do you deliver?',
    a: `${shop.city ? `We deliver across ${shop.city}.` : 'We deliver to your home.'} Enter your pincode when you order and we will confirm your area on WhatsApp.`,
  },
  {
    q: 'How can I pay?',
    a: 'GPay or any UPI app, card or cash on delivery. For UPI, a QR code with your total appears after you send the order.',
  },
  {
    q: 'What if my pack arrives damaged or wrong?',
    a: 'Send us a photo on WhatsApp as soon as it arrives, with your name and order date. We will check it and sort it out with you there.',
  },
];

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
