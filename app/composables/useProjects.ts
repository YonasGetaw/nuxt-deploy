// Shared projects data used by both the homepage component and the projects page
export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  category: string
  tags: string[]
  techStack: string[]
  emoji: string
  gradientFrom: string
  gradientTo: string
  liveUrl: string
  githubUrl: string
  features: string[]
  year: string
  image: string
}

export const useProjects = () => {
  const projects: Project[] = [
    {
      id: 'event-management',
      title: 'Event Management System',
      description: 'A full-stack Event Management System built using the PERN stack, enabling efficient event planning, registration, and management with role-based access.',
      longDescription: 'Developed a full-stack Event Management System using the PERN (PostgreSQL, Express, React, Node.js) stack to streamline event planning, registration, and management. Implemented role-based access for Admins, Organizers, and Attendees. Key features include event creation and scheduling, attendee registration, ticketing, and a dashboard with real-time analytics.',
      category: 'Web Application',
      tags: ['PERN Stack', 'SaaS', 'Authentication'],
      techStack: ['PostgreSQL', 'Express', 'React', 'Node.js', 'JWT'],
      emoji: '🎟️',
      gradientFrom: 'from-blue-400/20',
      gradientTo: 'to-yellow-400/20',
      liveUrl: 'https://silver-paletas-524ff5.netlify.app/',
      githubUrl: 'https://github.com/YonasGetaw/Full-stack-Event-Managment',
      features: [
        'Role-Based Access Control (Admins, Organizers, Attendees)',
        'Event creation, editing, scheduling and categorization',
        'Attendee registration and secure ticket generation',
        'Interactive dashboard with real-time registration analytics',
        'Responsive user interface tailored for all device sizes'
      ],
      year: '2025',
      image: '/images/projects/event-management.png'
    },
    {
      id: 'job-portal',
      title: 'Job Portal Website',
      description: 'A full-stack Job Portal Website designed to connect employers with job seekers efficiently, featuring advanced search filters and profile management.',
      longDescription: 'Developed a full-stack Job Portal Website to connect employers with job seekers efficiently. The application allows candidates to search for jobs, build their profiles, upload resumes, and apply for openings. Employers can post jobs, manage listings, and review applicant profiles.',
      category: 'Web Application',
      tags: ['Full-Stack', 'Job Portal', 'Database'],
      techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'CSS'],
      emoji: '💼',
      gradientFrom: 'from-yellow-400/20',
      gradientTo: 'to-amber-600/30',
      liveUrl: 'https://jop-portal-nu.vercel.app',
      githubUrl: 'https://github.com/YonasGetaw/jop_portal',
      features: [
        'User authentication for job seekers and employers',
        'Advanced job search filtering (location, salary, job type)',
        'Resume submission and candidate profile builder',
        'Employer job posting and applicant tracking dashboard',
        'Interactive UI with smooth transitions'
      ],
      year: '2025',
      image: '/images/projects/job-portal.png'
    },
    {
      id: 'food-recipe',
      title: 'Food Recipe System',
      description: 'Real-time food recipe platform with dynamic content and fast, responsive user experience.',
      longDescription: 'Developed a high-performance, real-time Food Recipe platform. The frontend is built using Nuxt 3 and Tailwind CSS for speed, hydration, and SEO optimization. The backend uses Go (Golang) for clean APIs, concurrency, and lightning-fast database query resolution. Features dynamic recipe search, categorization (e.g., Italian, African, Asian), rating systems, and interactive cooking mode instructions.',
      category: 'Web Application',
      tags: ['Nuxt 3', 'Go', 'Tailwind CSS'],
      techStack: ['Nuxt 3', 'Go', 'Tailwind CSS', 'PostgreSQL', 'Pinia'],
      emoji: '🍳',
      gradientFrom: 'from-orange-400/20',
      gradientTo: 'to-red-400/20',
      liveUrl: '#',
      githubUrl: 'https://github.com/YonasGetaw/food-delivery-system',
      features: [
        'Dynamic recipe search and real-time filtering',
        'High-performance backend API built with Go',
        'Responsive, hydration-optimized frontend in Nuxt 3',
        'Interactive step-by-step cooking mode',
        'User recipe submissions and rating system'
      ],
      year: '2026',
      image: '/images/projects/food-recipe.png'
    },
    {
      id: 'gift-website',
      title: 'Valentine Gift Website',
      description: 'An interactive, responsive gift website designed for Valentine\'s Day featuring custom visual cards and animations.',
      longDescription: 'Designed and developed a highly interactive gift website for Valentine\'s Day. The platform features customizable virtual card greetings, elegant CSS animations, a memory timeline, and responsiveness across all devices to provide a heartwarming digital gifting experience.',
      category: 'Creative Web',
      tags: ['Animations', 'Responsive', 'Interactive'],
      techStack: ['Vue.js', 'TailwindCSS', 'CSS3 Animations', 'HTML5'],
      emoji: '💝',
      gradientFrom: 'from-rose-400/20',
      gradientTo: 'to-red-500/20',
      liveUrl: 'https://yonigiftcom.netlify.app/',
      githubUrl: 'https://github.com/YonasGetaw',
      features: [
        'Stunning custom animations and hover effects',
        'Interactive digital letter and memory timeline',
        'Fully responsive design (mobile-first optimization)',
        'Integrated music player and background ambient control'
      ],
      year: '2026',
      image: '/images/projects/valentine-gift.png'
    },
    {
      id: 'ethiopis-kids-learning',
      title: 'Ethiopis Kids Learning Platform',
      description: 'A full-stack educational web platform designed to teach Ethiopian kids alphabets, numbers, shapes, colors, and basic coding.',
      longDescription: 'Developed a full-stack educational platform for Ethiopian children, designed to teach alphabets, numbers, shapes, colors, and basic coding skills in English, Amharic, and other local languages. Focused on localized interactive learning modules with audio aids.',
      category: 'Education Tech',
      tags: ['EdTech', 'Full-Stack', 'Localized'],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'TailwindCSS'],
      emoji: '🏫',
      gradientFrom: 'from-yellow-400/10',
      gradientTo: 'to-teal-400/20',
      liveUrl: 'https://ethiopiskidslarningplatform.netlify.app/',
      githubUrl: 'https://github.com/YonasGetaw/Ethiopis-Kids-E-learing',
      features: [
        'Localized language support (Amharic, English, etc.)',
        'Interactive audio-visual learning cards for kids',
        'Gamified quizzes and progress milestones',
        'Basic coding concepts adapted for children',
        'Secure dashboard for parents/teachers to monitor progress'
      ],
      year: '2024',
      image: '/images/projects/kids-learning.png'
    },
    {
      id: 'visiting-areas',
      title: 'Visiting Areas Platform',
      description: 'A full-stack web platform enabling users to explore visiting areas, historical landmarks, and local attractions.',
      longDescription: 'Developed a full-stack web platform that allows users to explore visiting areas, landmarks, and attractions. Includes reviews, ratings, search filters, and location mapping to guide tourists and local visitors.',
      category: 'Tourism & Travel',
      tags: ['Geolocation', 'Full-Stack', 'Community'],
      techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Mapbox API'],
      emoji: '🗺️',
      gradientFrom: 'from-indigo-400/20',
      gradientTo: 'to-purple-500/20',
      liveUrl: 'https://gentle-dragon-d5845e.netlify.app/',
      githubUrl: 'https://github.com/YonasGetaw/Torism-Managment-SystemByReact',
      features: [
        'Interactive maps with landmarks and attraction pins',
        'User review and rating system for places',
        'Advanced search filters based on category and region',
        'Responsive layout optimized for tourists on-the-go'
      ],
      year: '2024',
      image: '/images/projects/visiting-areas.png'
    }
  ]

  return { projects }
}
