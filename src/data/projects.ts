import project1 from '@/assets/project1.png';
import project2 from '@/assets/project2.png';
import project3 from '@/assets/project3.jpg';
import kallurayaImg from '@/assets/kalluraya-hotels.png';
import lakryshaImg from '@/assets/lakryshawear.png';

export interface ProjectData {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  features?: string[];
}

export const projects: ProjectData[] = [
  {
    id: 'kalluraya-hotels',
    title: 'Kalluraya Hotels',
    shortDescription: 'A premium platform for booking handpicked luxury hotels and boutique resorts worldwide.',
    longDescription:
      `A luxurious and responsive web platform for Kalluraya Hotels, allowing users to browse, search, and book premium stays, boutique resorts, and luxury accommodations. Built with the MERN stack and deployed on Netlify using a serverless architecture, it features seamless authentication, a stunning UI with smooth animations, and robust backend integrations for reservations and profile management.`,
    image: kallurayaImg,
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
    demo: 'https://kalluraya-hotels.netlify.app/',
    features: [
      'Premium, responsive UI/UX design',
      'User authentication and profile management',
      'Secure hotel booking and reservations',
      'Serverless backend architecture on Netlify',
      'Modern micro-animations and interactions',
    ],
  },
  {
    id: 'ecommerce',
    title: 'Lakrysha Wear – E-Commerce',
    shortDescription: 'A full-featured e-commerce platform for Lakrysha Wear with product browsing, cart management, and secure checkout.',
    longDescription:
      `Lakrysha Wear is a modern e-commerce platform that lets users browse curated fashion collections, manage shopping carts, and securely checkout with integrated payment processing. It features a powerful admin dashboard for managing products, viewing sales analytics, and tracking customer activity. The backend is fully RESTful and supports user accounts, order history, and custom promotions.`,
    image: lakryshaImg,
    tech: ['React', 'Node.js', 'Tailwind', 'TypeScript'],
    demo: 'https://lakryshawear.com/',
    features: [
      'Product catalog with search and filter',
      'Cart and order management',
      'Admin dashboard for analytics',
      'JWT authentication',
      'Responsive, modern UI',
    ],
  },
  {
    id: 'gpracta',
    title: 'GPracta Website',
    shortDescription: 'A professional website for GPracta Technology Services, showcasing training and consulting services.',
    longDescription:
      `Professional company site for GPracta Technology Services, providing detailed pages for services, training programs, blog integration, and a dynamic contact form. The site is optimized for SEO and performance, accessible, and easy to update. Rich hero sections, testimonials, and resource carousels showcase the company's value.`,
    image: project2,
    tech: ['React', 'Express', 'Node.js', 'Tailwind'],
    demo: 'https://gpracta.com',
    features: [
      'Dynamic content pages',
      'Contact/inquiry form',
      'Blog integration',
      'Fully responsive design',
      'Modern animations and branding',
    ],
  },
];
