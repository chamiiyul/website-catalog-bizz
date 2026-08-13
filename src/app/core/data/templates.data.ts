import { WebsiteTemplate } from '../models/template.model';

// Centralized template catalog.
// Adding a 7th template only requires pushing a new object here — no UI changes needed.
export const TEMPLATES: WebsiteTemplate[] = [
  {
    id: 1,
    slug: 'savor',
    name: 'Savor',
    tagline: 'Restaurant & Dining Landing Page',
    category: 'Restaurant',
    shortDescription: 'A warm, appetite-driven landing page for restaurants and cafés.',
    description:
      'Savor is built for restaurants, cafés, and bistros that want an elegant online presence. It highlights your menu, ambiance, and reservations with rich imagery and a warm, inviting layout that turns visitors into diners.',
    previewImage: 'https://picsum.photos/seed/savor-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/savor-1/1200/800',
      'https://picsum.photos/seed/savor-2/1200/800',
      'https://picsum.photos/seed/savor-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/savor',
    startingPrice: 249,
    features: ['Menu showcase section', 'Reservation call-to-action', 'Photo gallery', 'Chef & story section', 'Location & hours map'],
    technologies: ['Angular', 'PrimeNG', 'Responsive CSS Grid'],
    tags: ['restaurant', 'cafe', 'food'],
    featured: true,
    faq: [
      { question: 'Can I add my own menu items?', answer: 'Yes, the menu section is fully editable with your dishes, prices, and photos.' },
      { question: 'Does it support online reservations?', answer: 'It includes a reservation call-to-action that can connect to your booking tool of choice.' },
    ],
  },
  {
    id: 2,
    slug: 'nexa',
    name: 'Nexa',
    tagline: 'Business & SaaS Landing Page',
    category: 'Business',
    shortDescription: 'A sharp, conversion-focused page for startups and business services.',
    description:
      'Nexa is designed for businesses and SaaS products that need to communicate value fast. Clean sections for features, pricing, and testimonials help you build trust and drive sign-ups or inquiries.',
    previewImage: 'https://picsum.photos/seed/nexa-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/nexa-1/1200/800',
      'https://picsum.photos/seed/nexa-2/1200/800',
      'https://picsum.photos/seed/nexa-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/nexa',
    startingPrice: 279,
    features: ['Feature comparison grid', 'Testimonials carousel', 'Pricing section', 'Newsletter signup', 'Trust badges'],
    technologies: ['Angular', 'PrimeNG', 'SCSS'],
    tags: ['business', 'saas', 'startup'],
    featured: true,
    faq: [
      { question: 'Is it suitable for a service business?', answer: 'Yes, Nexa works well for consulting, agencies, and B2B service companies.' },
      { question: 'Can sections be reordered?', answer: 'Yes, the layout is modular so sections can be reordered during customization.' },
    ],
  },
  {
    id: 3,
    slug: 'canvas',
    name: 'Canvas',
    tagline: 'Portfolio & Creative Landing Page',
    category: 'Portfolio',
    shortDescription: 'A minimal, image-first layout for creatives and freelancers.',
    description:
      'Canvas puts your work front and center. Built for designers, photographers, and freelancers, it uses generous whitespace and a strong grid to let your portfolio pieces speak for themselves.',
    previewImage: 'https://picsum.photos/seed/canvas-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/canvas-1/1200/800',
      'https://picsum.photos/seed/canvas-2/1200/800',
      'https://picsum.photos/seed/canvas-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/canvas',
    startingPrice: 229,
    features: ['Masonry project grid', 'Case study layout', 'About & skills section', 'Client logos', 'Contact section'],
    technologies: ['Angular', 'PrimeNG', 'CSS Grid'],
    tags: ['portfolio', 'creative', 'freelancer'],
    featured: true,
    faq: [
      { question: 'How many projects can I show?', answer: 'The grid supports as many projects as you need — it scrolls and paginates gracefully.' },
      { question: 'Is it good for photographers?', answer: 'Yes, the image-first layout was designed with visual portfolios in mind.' },
    ],
  },
  {
    id: 4,
    slug: 'gentleman',
    name: 'Gentleman',
    tagline: 'Beauty & Grooming Landing Page',
    category: 'Beauty',
    shortDescription: 'A bold, editorial page for salons, barbershops, and beauty brands.',
    description:
      'Gentleman brings a confident, editorial feel to beauty and grooming businesses. Highlight your services, pricing, and booking options with a layout that feels premium and on-brand.',
    previewImage: 'https://picsum.photos/seed/gentleman-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/gentleman-1/1200/800',
      'https://picsum.photos/seed/gentleman-2/1200/800',
      'https://picsum.photos/seed/gentleman-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/gentleman',
    startingPrice: 239,
    features: ['Services & price list', 'Booking call-to-action', 'Before/after gallery', 'Team section', 'Reviews section'],
    technologies: ['Angular', 'PrimeNG', 'SCSS'],
    tags: ['beauty', 'salon', 'barbershop'],
    featured: true,
    faq: [
      { question: 'Can I list multiple service tiers?', answer: 'Yes, the price list section supports multiple services and tiers.' },
      { question: 'Is there a booking integration?', answer: 'The booking button links out to your booking system of choice.' },
    ],
  },
  {
    id: 5,
    slug: 'haven',
    name: 'Haven',
    tagline: 'Real Estate Landing Page',
    category: 'Real Estate',
    shortDescription: 'A refined listing-style page for agents and property brands.',
    description:
      'Haven presents properties with clarity and trust. Built for real estate agents and small agencies, it combines listing highlights, neighborhood info, and a strong lead-capture flow.',
    previewImage: 'https://picsum.photos/seed/haven-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/haven-1/1200/800',
      'https://picsum.photos/seed/haven-2/1200/800',
      'https://picsum.photos/seed/haven-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/haven',
    startingPrice: 289,
    features: ['Property highlight section', 'Amenities grid', 'Neighborhood info', 'Lead capture form', 'Agent profile'],
    technologies: ['Angular', 'PrimeNG', 'Responsive Grid'],
    tags: ['real estate', 'property', 'agent'],
    featured: true,
    faq: [
      { question: 'Can I feature multiple properties?', answer: 'Yes, the highlight section can be adapted to showcase several listings.' },
      { question: 'Does it include a contact form for leads?', answer: 'Yes, a dedicated lead capture form is included.' },
    ],
  },
  {
    id: 6,
    slug: 'everly',
    name: 'Everly',
    tagline: 'Wedding & Event Landing Page',
    category: 'Wedding',
    shortDescription: 'An elegant, romantic layout for wedding and event businesses.',
    description:
      'Everly is crafted for wedding planners, venues, and event businesses. Soft typography and a story-driven layout create an emotional, elegant experience for couples browsing your services.',
    previewImage: 'https://picsum.photos/seed/everly-main/900/650',
    galleryImages: [
      'https://picsum.photos/seed/everly-1/1200/800',
      'https://picsum.photos/seed/everly-2/1200/800',
      'https://picsum.photos/seed/everly-3/1200/800',
    ],
    demoUrl: 'https://demo.studioform.co/everly',
    startingPrice: 259,
    features: ['Love story / about section', 'Packages section', 'Gallery of past events', 'RSVP / inquiry form', 'Testimonials'],
    technologies: ['Angular', 'PrimeNG', 'SCSS'],
    tags: ['wedding', 'events', 'planner'],
    featured: true,
    faq: [
      { question: 'Can this be used for event venues too?', answer: 'Yes, the layout adapts well to venues and event planning businesses.' },
      { question: 'Is there a packages comparison?', answer: 'Yes, a dedicated packages section makes it easy to compare offerings.' },
    ],
  },
];

export const CATEGORIES: string[] = ['All', 'Business', 'Restaurant', 'Portfolio', 'Beauty', 'Real Estate', 'Wedding'];
