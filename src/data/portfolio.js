export const portfolioData = {
  profile: {
    name: 'Min Khant Zaw',
    initials: 'MKZ',
    role: 'Junior Full-Stack Web Developer',
    tagline:
      'I build full-stack web applications with PHP Laravel and React, and I\'m always eager to learn, grow, and take on new challenges.',
    availability: 'Available for new opportunities',
    location: 'Yangon, Myanmar (Remote-friendly)',
    email: 'minkhantzaw5232oo4@gmail.com',
    avatar: '/assets/images/photo_2026-12-06_13-20-50.jpg',
    resumeUrl: '#contact', // Replace with '/resume.pdf' when you add your CV to public/
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  socials: [
    { name: 'GitHub', url: 'https://github.com/chocoberry-2004', icon: 'github' },
    { name: 'Email', url: 'mailto:minkhantzaw5232oo4@gmail.com', icon: 'mail' },
  ],

  about: {
    heading: 'Curious about computing, building full-stack applications.',
    paragraphs: [
      "I'm a junior full-stack web developer with a Level 5 Diploma in Computing from NCC Education. I build web applications with PHP Laravel and React, and I have worked alongside Express backend developers. I'm also comfortable with MySQL database design and Android development in Kotlin.",
      "I'm genuinely enthusiastic about computing and quick to learn new tools and ideas. Earlier roles in nursing support and school teaching taught me to communicate clearly, work well in a team, and stay calm under pressure, and I bring those habits to every project.",
    ],
    highlights: [
      { label: 'Education', value: 'NCC Level 5 Diploma' },
      { label: 'Experience', value: 'Web Dev Internship' },
      { label: 'Primary Stack', value: 'Laravel & React' },
      { label: 'Strengths', value: 'Quick Learner' },
    ],
  },

  skills: [
    {
      category: 'Programming Languages',
      items: ['JavaScript', 'PHP', 'Python', 'C#', 'Kotlin'],
    },
    {
      category: 'Web Development',
      items: [
        'React JS',
        'PHP Laravel',
        'Blade Templates',
        'Tailwind CSS',
        'HTML5 & CSS3',
        'REST APIs',
        'Authentication & Middleware',
      ],
    },
    {
      category: 'Data, Mobile & Security',
      items: [
        'MySQL',
        'Database Design (ERD)',
        'Android Development',
        'PestPHP Testing',
        'Network Security',
        'Cryptography',
      ],
    },
  ],

  // TODO: add your GitHub repository URL to each project's repoUrl (currently '#').
  // TODO: add JobHub's live URL once it is deployed.
  projects: [
    {
      title: 'JobHub',
      description:
        'Full-stack job posting website for employers, with subscription tiers, payment handling, job posting limits enforced by middleware, an admin promotions panel, and dashboard charts.',
      tech: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL', 'PestPHP'],
      image: '/assets/images/job-hub.png',
      liveUrl: 'https://mkz-jobhub.infinityfree.io/?i=1',
      repoUrl: '#',
      featured: true,
      accent: 'from-indigo-500 to-cyan-500',
    },
    {
      title: 'M.S.T College Website',
      description:
        'College profile website with a content management system, so staff can publish and update college information without touching code.',
      tech: ['React', 'JavaScript'], // TODO: add your backend and database if you want them shown
      image: '/assets/images/mst.png',
      liveUrl: 'https://mst-full-frontend.onrender.com/',
      repoUrl: '#',
      featured: true,
      accent: 'from-violet-500 to-fuchsia-500',
    },
    {
      title: 'Restaurant Management System',
      description:
        'React-based restaurant management system for running day-to-day restaurant operations through a single web interface.',
      tech: ['React', 'JavaScript'], // TODO: add your backend and database
      image: '/assets/images/rms.png',
      liveUrl: 'https://rms-react.onrender.com/',
      repoUrl: '#',
      featured: true,
      accent: 'from-amber-500 to-rose-500',
    },
    {
      title: 'FoodFusion Blog',
      description:
        'Food blog website with a content management system for creating, editing, and organizing posts.',
      tech: ['PHP'], // TODO: add your database and front-end tools (e.g. 'MySQL')
      image: '/assets/images/food-fusion.png',
      liveUrl: 'http://mkz-foodfusion.site.je/index.php?page=home',
      repoUrl: '#',
      featured: false,
      accent: 'from-emerald-500 to-teal-500',
    },
   
  ],

  experience: [
    {
      role: 'Junior Web Developer (Internship)',
      company: 'Big Tech',
      period: '2025 — 2026',
      description:
        'Worked with the development team to build and maintain web application features.',
      highlights: [
        'Developed and maintained web application features using PHP, Laravel, and MySQL.',
        'Collaborated with teammates to build, test, and fix project deliverables.',
        'Applied clean coding practices and responsive front-end design.',
      ],
    },
    {
      role: 'FITP Web Development Competitor (Future IT Professionals)',
      company: 'MCPA Yangon Region · MICT Park, Hlaing Campus',
      period: 'Sep 12, 2026 (8h)',
      description:
        'Competed in the 8-hour timed Web Development track (8:00 AM — 4:00 PM) organized by the Myanmar Computing Professionals Association (MCPA) Yangon Region.',
      highlights: [
        'Designed and built a functional Hospital Booking System prototype within an 8-hour deadline.',
        'Applied rapid problem-solving, UI implementation, and end-to-end feature delivery under competition pressure.',
      ],
    },
    {
      role: 'Assistant Teacher',
      company: 'Guarantee Private High School, Kwan Kyan Kone',
      period: '2023 — 2024',
      description:
        'Supported the lead teacher in delivering lessons and managing the classroom.',
      highlights: [
        'Helped students with coursework, marked assignments, and tracked progress.',
        'Communicated with students and staff to maintain a positive learning environment.',
      ],
    },
    {
      role: 'Nursing Assistant',
      company: 'Kawhmu',
      period: '2022 — 2023',
      description:
        'Provided daily care and support to patients under the guidance of nursing staff.',
      highlights: [
        'Assisted with patient monitoring, hygiene, comfort, and mobility.',
        'Worked in a team environment with care, discipline, and attention to detail.',
      ],
    },
  ],

  contact: {
    heading: "Let's build something together",
    subheading:
      "Have a project in mind, a role you'd like to discuss, or just want to say hello? Send a message and I'll get back to you as soon as I can.",
    // Add your Web3Forms (https://web3forms.com) or Formspree (https://formspree.io) endpoint URL below.
    // When left empty (''), the form opens the visitor's email client via mailto: as a fallback.
    formEndpoint: '',
  },
}