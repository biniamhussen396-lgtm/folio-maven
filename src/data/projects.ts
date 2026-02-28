export interface Project {
  id: string;
  title: string;
  category: 'Branding' | 'Web Design' | 'Editorial' | 'Product' | 'UI/UX';
  image: string;
  description: string;
  year: string;
  client: string;
  challenge: string;
  solution: string;
  results: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Modernist Identity',
    category: 'Branding',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-1---branding-1991dd04-1772300900001.webp',
    description: 'A minimalist branding overhaul for a leading architectural firm.',
    year: '2023',
    client: 'Struktur Architects',
    challenge: 'The client needed a visual language that reflected their precision and minimalist philosophy while standing out in a crowded market.',
    solution: 'We developed a monochrome palette and a custom grid-based logo system that scales perfectly from business cards to skyscraper signage.',
    results: ['30% increase in lead generation', 'Awarded "Design of the Year" by ArchDaily', 'Unified brand voice across 5 global offices'],
  },
  {
    id: '2',
    title: 'Ether Mobile App',
    category: 'UI/UX',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-2---web-design-908f9c3f-1772300902754.webp',
    description: 'A futuristic cryptocurrency management interface.',
    year: '2024',
    client: 'Ether Labs',
    challenge: 'Crypto apps are often cluttered and intimidating for new users. The goal was to make complex financial data accessible.',
    solution: 'A glassmorphism-inspired UI with simplified navigation and real-time visualization of market trends.',
    results: ['4.8/5 App Store rating', '1M+ active monthly users', 'Reduced transaction friction by 40%'],
  },
  {
    id: '3',
    title: 'Typographia Magazine',
    category: 'Editorial',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-3---editorial-design-a1746e90-1772300899977.webp',
    description: 'High-end quarterly publication focusing on modern typefaces.',
    year: '2023',
    client: 'Design Press',
    challenge: 'Creating a print magazine that feels as dynamic as digital media while honoring traditional typesetting.',
    solution: 'Bold, experimental layouts combined with classic serif fonts and high-quality tactile paper stocks.',
    results: ['Subscription growth of 150%', 'Featured in Creative Review', 'Sold out in 12 major cities'],
  },
  {
    id: '4',
    title: 'Lumina Speaker',
    category: 'Product',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-4---product-design-cd1e7208-1772300899538.webp',
    description: 'Next-generation smart speaker with integrated ambient lighting.',
    year: '2024',
    client: 'Aura Sound',
    challenge: 'Integrating a high-fidelity speaker into a piece of home decor that people actually want to display.',
    solution: 'A seamless metallic cylinder that acts as both a premium speaker and a customizable smart lamp.',
    results: ['Red Dot Design Award Winner', 'Pre-orders exceeded targets by 200%', 'Sustainability-first manufacturing process'],
  },
  {
    id: '5',
    title: 'Studio X Workspace',
    category: 'Web Design',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-5---interior-design-0fe2cf8b-1772300899992.webp',
    description: 'Digital hub for a creative co-working space.',
    year: '2023',
    client: 'Nexus Hub',
    challenge: 'A website that needs to serve as both a marketing tool and a booking platform for members.',
    solution: 'A clean, intuitive interface with a custom booking engine and interactive floor plans.',
    results: ['100% occupancy within 2 months', 'Booking process time reduced by 60%', 'Mobile traffic increased by 80%'],
  },
  {
    id: '6',
    title: 'Systematic Brand',
    category: 'Branding',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/84dd0afa-b98a-42c1-8753-a0ed66e0e589/project-6---identity-system-05815966-1772300905264.webp',
    description: 'Comprehensive design system for a global tech conglomerate.',
    year: '2022',
    client: 'Nova Corp',
    challenge: 'The client had 15+ sub-brands with no visual consistency, leading to brand dilution.',
    solution: 'A modular design system with flexible components that work across all platforms and sub-brands.',
    results: ['Reduced design-to-development time by 50%', 'Unified global brand presence', 'Winner of the Brand Impact Award'],
  },
];