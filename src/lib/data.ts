import { Article, Project, Service, Stat, Testimonial } from "./types";

export const services: Service[] = [
  {
    id: 1,
    number: "01",
    title: "Architectural Design",
    description:
      "Comprehensive architectural solutions from conceptual design through construction documentation, ensuring structural integrity with aesthetic excellence.",
  },
  {
    id: 2,
    number: "02",
    title: "Interior Design",
    description:
      "Curated interior environments that balance functionality with timeless elegance, tailored to each client's unique lifestyle and vision.",
  },
  {
    id: 3,
    number: "03",
    title: "Exterior Design",
    description:
      "Striking façades and outdoor environments that harmonize with surroundings while creating powerful architectural statements.",
  },
  {
    id: 4,
    number: "04",
    title: "3D Visualization",
    description:
      "Photorealistic renderings and virtual walkthroughs that bring architectural concepts to life before construction begins.",
  },
  {
    id: 5,
    number: "05",
    title: "Project Master Planning",
    description:
      "Strategic master plans for large-scale developments, balancing urban growth with environmental sustainability and community needs.",
  },
  {
    id: 6,
    number: "06",
    title: "Landscape Design",
    description:
      "Thoughtful landscape architecture that integrates natural elements with built environments for cohesive, inspiring spaces.",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Meridian Residential Tower",
    category: "Architectural Design",
    location: "Gulshan, Dhaka",
    year: "2023",
    services: ["Architectural Design", "Interior Design", "3D Visualization"],
    description:
      "A 24-story luxury residential tower defined by its geometric façade and seamless integration of private and communal spaces. The design emphasizes natural light penetration and cross-ventilation for sustainable living.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=80",
      "https://images.unsplash.com/photo-1545083661-b5b9025e9a48?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    ],
  },
  {
    id: 2,
    title: "Horizon Corporate Campus",
    category: "Master Planning",
    location: "Bashundhara, Dhaka",
    year: "2022",
    services: [
      "Project Master Planning",
      "Architectural Design",
      "Landscape Design",
    ],
    description:
      "A 12-acre corporate campus designed for one of Bangladesh's leading conglomerates. The master plan integrates office towers, recreational facilities, and lush green corridors in a cohesive urban environment.",
    image:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=900&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&q=80",
    ],
  },
  {
    id: 3,
    title: "Luminary Cultural Centre",
    category: "Public Architecture",
    location: "Motijheel, Dhaka",
    year: "2022",
    services: ["Architectural Design", "Interior Design", "3D Visualization"],
    description:
      "A landmark cultural institution celebrating Bangladeshi heritage through contemporary architectural language. The building's sculptural form references traditional motifs while remaining thoroughly modern.",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=900&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=900&q=80",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900&q=80",
    ],
  },
  {
    id: 4,
    title: "Serenity Villa Estate",
    category: "Residential Design",
    location: "Uttara, Dhaka",
    year: "2023",
    services: [
      "Architectural Design",
      "Interior Design",
      "Exterior Design",
      "Landscape Design",
    ],
    description:
      "An exclusive private villa that blurs boundaries between indoor and outdoor living. Expansive glass walls, a reflecting pool, and terraced gardens create a sanctuary of calm in the urban landscape.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=900&q=80",
    ],
  },
  {
    id: 5,
    title: "Atlas Mixed-Use Development",
    category: "Mixed-Use",
    location: "Banani, Dhaka",
    year: "2021",
    services: [
      "Project Master Planning",
      "Architectural Design",
      "3D Visualization",
    ],
    description:
      "A dynamic mixed-use precinct combining premium retail, Grade-A offices, and luxury residences. The development creates a new urban destination through carefully choreographed public spaces and activated ground floors.",
    image:
      "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=900&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=900&q=80",
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?w=900&q=80",
    ],
  },
  {
    id: 6,
    title: "Verdant Landscape Retreat",
    category: "Landscape Design",
    location: "Gazipur, Dhaka",
    year: "2024",
    services: ["Landscape Design", "Exterior Design", "3D Visualization"],
    description:
      "A comprehensive landscape design for a 5-acre retreat center combining native planting, water features, and contemplative garden rooms to create an immersive natural sanctuary.",
    image:
      "https://images.unsplash.com/photo-1465301055284-72f355cfc66e?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1465301055284-72f355cfc66e?w=900&q=80",
      "https://images.unsplash.com/photo-1416339442236-8ceb164046f8?w=900&q=80",
      "https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?w=900&q=80",
    ],
  },
];

export const stats: Stat[] = [
  { value: "15+", numericValue: 15, label: "Years Experience", suffix: "+" },
  {
    value: "100+",
    numericValue: 100,
    label: "Projects Completed",
    suffix: "+",
  },
  { value: "99", numericValue: 99, label: "Happy Clients", suffix: "" },
  { value: "5.0", numericValue: 5, label: "Average Rating", suffix: "" },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rashida Khanam",
    company: "Bashundhara Group",
    role: "Head of Development",
    quote:
      "Evangel Architects transformed our vision into a landmark structure. Their attention to detail, technical expertise, and aesthetic sensibility set them apart from every other firm we have worked with.",
    rating: 5,
  },
  {
    id: 2,
    name: "Tanvir Ahmed",
    company: "Summit Holdings Ltd.",
    role: "Managing Director",
    quote:
      "From the first concept sketch to the final handover, Evangel delivered beyond our expectations. The campus they designed has become a source of pride for our entire organization.",
    rating: 5,
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    company: "Private Residence",
    role: "Homeowner",
    quote:
      "Living in a home designed by Evangel Architects is a daily privilege. Every space is considered, every detail intentional. They did not just design a house — they created a home.",
    rating: 5,
  },
  {
    id: 4,
    name: "Karim Uddin",
    company: "Concord Real Estate",
    role: "Chief Executive Officer",
    quote:
      "Their master planning work for our mixed-use development was exemplary. The team's ability to balance commercial viability with architectural quality is remarkable.",
    rating: 5,
  },
];

export const articles: Article[] = [
  {
    id: 1,
    title: "The Future of Sustainable Architecture in Bangladesh",
    excerpt:
      "As climate challenges intensify, Bangladeshi architects are pioneering innovative approaches to sustainable design that honour local traditions while embracing modern technology.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    date: "January 15, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Biophilic Design: Bringing Nature into Urban Spaces",
    excerpt:
      "Exploring how the integration of natural elements into architectural design improves wellbeing, productivity, and creates more liveable urban environments.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    date: "February 2, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Material Honesty: The Philosophy Behind Our Design Language",
    excerpt:
      "An insight into how Evangel Architects approaches material selection — choosing authenticity over decoration to create spaces with depth, texture, and enduring character.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    date: "February 20, 2026",
    readTime: "6 min read",
  },
];
