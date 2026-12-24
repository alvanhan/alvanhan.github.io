window.PORTFOLIO_DATA = {
  profile: {
    name: 'Alvan Hanani',
    role: 'Fullstack & Backend Engineer',
    location: 'Bandung, Indonesia',
    avatar: 'assets/images/profile/56665218.jpg',
    bio: 'Software engineer with 5+ years of experience building web applications, distributed backend services, and high-volume data pipelines across banking, insurtech, and national platforms.',
    focus: 'Java Spring Boot, Node.js, Laravel, Python, Rust & Angular/React',
    email: 'vanhanid@gmail.com',
    whatsapp: '6285155151576',
    phoneDisplay: '+62 851-5515-1576',
    github: 'https://github.com/alvanhan',
    githubHandle: 'github.com/alvanhan',
    linkedin: 'https://www.linkedin.com/in/alvan-hanani',
    linkedinHandle: 'linkedin.com/in/alvan-hanani',
  },

  builtWith: ['Vue 3', 'Tailwind CSS', 'Ionicons', 'Vanilla CSS', 'GitHub Pages'],

  metrics: [
    { label: 'Users Handled', value: '12M+', sub: 'National & enterprise platforms' },
    { label: 'Projects Delivered', value: '15+', sub: 'Production systems shipped' },
    { label: 'Companies', value: '5', sub: 'Banking, agency & tech teams' },
    { label: 'Languages', value: '7', sub: 'Java, PHP, TS, Python, Go, Rust' },
  ],

  companies: [
    { name: 'Bank Mega Syariah', logo: 'assets/images/company/Logo_bank_mega_syariah_new.png' },
    { name: 'Vodjo Teknologi', logo: 'assets/images/company/vodjo-logo-black.png' },
    { name: 'Rahadhyan Integrasi', logo: 'assets/images/company/rin.png' },
    { name: 'Salvus Inti', logo: 'assets/images/company/PT-SALVUS-INTI-1.png' },
    { name: 'Five Code Dev', logo: 'assets/images/magang/five-code-development-pt-lima-kode-teknologi-.png' },
  ],

  projects: [
    {
      id: 'bms',
      category: 'banking',
      company: 'PT Bank Mega Syariah',
      domain: 'Banking',
      badge: '500K+ rows · -80% export',
      title: 'Pipecore Rust Engine & Banking Portals',
      summary:
        'Built Pipecore, a custom Rust bulk Excel ingestion engine processing 500K+ rows with JSON schema validation; reengineered 4M+ streaming exports (10 min to 1 to 2 min); engineered a Pentaho Carte API ETL monitoring portal; and modernized internal Hajj, OPGD, and HR systems into Java Spring Boot & Angular.',
      caption: 'Public login & portal interfaces shown for banking confidentiality',
      tags: ['Rust', 'Java Spring Boot', 'Angular', 'PHP Streaming', 'Pentaho API'],
      images: [
        { src: 'assets/images/bank/bank-1.jpeg', alt: 'Bank Mega Syariah: Pelaporan BMS' },
        { src: 'assets/images/bank/bank-2.jpeg', alt: 'Bank Mega Syariah: Portal Interface 2' },
        { src: 'assets/images/bank/bank-3.jpeg', alt: 'Bank Mega Syariah: Portal Interface 3' },
        { src: 'assets/images/bank/bank-4.jpeg', alt: 'Bank Mega Syariah: Portal Interface 4' },
      ],
    },
    {
      id: 'ayopramuka',
      category: 'national',
      company: 'PT Rahadhyan Integrasi Nusantara',
      domain: 'National',
      badge: '12M+ users',
      title: 'AyoPramuka Microservices Migration',
      summary:
        'Led the migration of Indonesia’s official national scouting platform serving 12M+ users across 34+ provinces from a legacy Laravel monolith to distributed NestJS microservices, eliminating outages during 10K+ concurrent spikes and supporting 55K+ active users per feature with Datadog & Grafana observability.',
      caption: 'AyoPramuka Kwarnas · National platform screens',
      tags: ['NestJS', 'Microservices', 'Datadog', 'Grafana', 'Jenkins CI/CD'],
      images: [
        { src: 'assets/images/rahadyan/ayopramuka-1.jpeg', alt: 'AyoPramuka Kwarnas: Play Store' },
        { src: 'assets/images/rahadyan/ayopramuka-2.jpeg', alt: 'AyoPramuka Kwarnas: Platform View 2' },
        { src: 'assets/images/rahadyan/ayopramuka-3.jpeg', alt: 'AyoPramuka Kwarnas: Platform View 3' },
      ],
    },
    {
      id: 'mirae',
      category: 'agency',
      company: 'PT Vodjo Teknologi Indonesia',
      domain: 'Capital Markets',
      badge: 'Enterprise CMS',
      title: 'Mirae Asset Sekuritas CMS & API',
      summary:
        'Built a scalable Node.js & Strapi CMS and RESTful API delivering custom content builder, whistleblowing reporting, ticketing, event scheduling, and reporting modules for seamless handover to the client’s internal engineering team.',
      caption: 'Mirae Asset Sekuritas · Web & CMS platform',
      tags: ['Node.js', 'Strapi', 'RESTful APIs', 'Ticketing', 'Reporting'],
      images: [
        { src: 'assets/images/vodjo/sekuritas/mirae-1.jpeg', alt: 'Mirae Asset Sekuritas: Overview' },
        { src: 'assets/images/vodjo/sekuritas/mirae-2.jpeg', alt: 'Mirae Asset Sekuritas: Modules' },
      ],
    },
    {
      id: 'padel',
      category: 'agency',
      company: 'PT Vodjo Teknologi Indonesia',
      domain: 'Booking & Payments',
      badge: 'Real-time APIs',
      title: 'Beach Padel Club & Sam Rumah APIs',
      summary:
        'Engineered Express.js & Redis RESTful APIs powering web CMS and mobile apps for Beach Padel Club with real-time court scheduling, add-on bookings, and Xendit / DOKU Wallet payments, plus Python/FastAPI & MongoDB APIs for Sam Rumah (Malaysia).',
      caption: 'Beach Padel Club · Admin & booking workflows',
      tags: ['Express.js', 'Redis', 'Python FastAPI', 'MongoDB', 'Xendit & DOKU'],
      images: [
        { src: 'assets/images/vodjo/padel/padel-1.jpeg', alt: 'Beach Padel Club: Admin Login' },
        { src: 'assets/images/vodjo/padel/padel-2.jpeg', alt: 'Beach Padel Club: Scheduling' },
        { src: 'assets/images/vodjo/padel/padel-3.jpeg', alt: 'Beach Padel Club: Bookings' },
        { src: 'assets/images/vodjo/padel/padel-4.jpeg', alt: 'Beach Padel Club: Add-ons' },
      ],
    },
    {
      id: 'salvus',
      category: 'insurtech',
      company: 'PT Salvus Inti',
      domain: 'Insurtech',
      badge: 'Millions of records',
      title: 'SPECTRUM Search Portal & DDD Architecture',
      summary:
        'Engineered a high-speed Laravel & Elasticsearch search portal and sync pipeline over heavily joined tables and BigQuery; led the transition from MVC to Domain-Driven Design (DDD); and built a NestJS + Redis intermediary API layer.',
      caption: 'SPECTRUM · Core admin & contract operations',
      tags: ['Laravel', 'Elasticsearch', 'BigQuery', 'NestJS', 'Redis', 'DDD'],
      images: [
        { src: 'assets/images/salvus/salvus-1.jpeg', alt: 'SPECTRUM: Superadministration' },
        { src: 'assets/images/salvus/salvus-2.jpeg', alt: 'SPECTRUM: Portal View 2' },
        { src: 'assets/images/salvus/salvus-3.jpeg', alt: 'SPECTRUM: Portal View 3' },
      ],
    },
  ],

  experiences: [
    {
      role: 'Fullstack Developer',
      company: 'PT Bank Mega Syariah',
      location: 'Jakarta, Indonesia',
      period: 'May 2026 - May 2027',
      points: [
        'Architected and built Pipecore, a custom Rust engine for bulk Excel import/export with JSON schema validation and direct DB ingestion (500K+ rows).',
        'Engineered a real-time Pentaho Carte API ETL job monitoring portal with node-level status, log retrieval, and direct job reruns.',
        'Reengineered 4M+ record bulk Excel exports with PHP streaming, SQL cursors, ExcelJS, and ZIP archiving, cutting export time by 80% (10 min to 1 to 2 min).',
        'Modernized legacy PHP Hajj, OPGD dashboard, and internal HR eLearning apps into decoupled Java Spring Boot and Angular services.',
      ],
    },
    {
      role: 'Backend Developer',
      company: 'PT Vodjo Teknologi Indonesia',
      location: 'Remote, Bandung',
      period: 'Nov 2025 - Sep 2026',
      points: [
        'Built Node.js & Strapi CMS and RESTful APIs for Mirae Sekuritas (content builder, whistleblowing, ticketing, scheduling, reporting).',
        'Integrated Xendit payment workflows and transitioned swiftly to DOKU Wallet to resolve approval constraints with zero disruption.',
        'Developed Python, FastAPI & MongoDB mobile APIs for Sam Rumah in cross-border collaboration with Malaysian engineers.',
        'Engineered Express.js & Redis APIs powering web CMS and mobile apps for Beach Padel Club real-time court and add-on bookings.',
      ],
    },
    {
      role: 'Backend Developer',
      company: 'PT Rahadhyan Integrasi Nusantara',
      location: 'Bandung, Indonesia',
      period: 'Aug 2024 - Sep 2025',
      points: [
        'Spearheaded migration of AyoPramuka (12M+ users across 34+ provinces) from Laravel monolith to distributed NestJS microservices.',
        'Engineered 3 core high-traffic microservices supporting 5,000 to 55,000+ active users per feature with zero downtime.',
        'Implemented distributed activity logging with Datadog and Grafana inside a Jenkins CI/CD pipeline.',
      ],
    },
    {
      role: 'Full-Stack Developer',
      company: 'PT Salvus Inti',
      location: 'Jakarta, Indonesia',
      period: 'Jul 2021 - Jul 2024',
      points: [
        'Developed and maintained core Laravel applications and Admin CMS for financial journaling and customer contract creation.',
        'Engineered a Laravel & Elasticsearch search portal and sync pipeline over BigQuery to query millions of contracts in seconds.',
        'Led MVC-to-DDD migration with a reusable boilerplate and architected a NestJS + Redis intermediary API with database-backed queues.',
      ],
    },
  ],

  education: {
    degree: 'Bachelor of Computer Science',
    school: 'University of Informatics and Business Indonesia',
    location: 'Bandung, Indonesia',
    period: 'Oct 2022 - Feb 2026',
    gpa: '3.75 / 4.00',
    details:
      'Focused on Machine Learning and Deep Learning in Natural Language Processing (NLP), specifically Aspect-Based Sentiment Analysis (ABSA) for fine-grained opinion extraction and local language processing.',
  },

  stack: [
    { category: 'Languages', items: ['Java', 'PHP', 'TypeScript', 'JavaScript', 'Python', 'Go', 'Rust'] },
    { category: 'Backend & APIs', items: ['Java Spring Boot', 'Laravel', 'NestJS', 'Express.js', 'FastAPI', 'Strapi', 'RESTful APIs'] },
    { category: 'Frontend', items: ['Angular', 'React', 'Vue.js', 'HTML5', 'CSS3'] },
    { category: 'Data & Search', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'BigQuery'] },
    { category: 'ETL & Messaging', items: ['Pentaho PDI / Carte API', 'Talend', 'Apache Kafka', 'RabbitMQ'] },
    { category: 'Architecture & DevOps', items: ['Microservices', 'DDD', 'Docker', 'Jenkins CI/CD', 'Datadog', 'Grafana', 'Nginx'] },
    { category: 'Payments & Domain', items: ['Xendit', 'Midtrans', 'DOKU Wallet', 'Core Banking Reporting', 'FSD / ERD / PRD'] },
  ],
};
