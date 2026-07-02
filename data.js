/* ============================================================
   DATA.JS – HIREHUB MOCK DATA
   ============================================================ */

const DATA = {
    // ---------- STATISTICS ----------
    statistics: {
        jobs: 12500,
        companies: 4800,
        hired: 23000,
        satisfaction: 97
    },

    // ---------- CATEGORIES ----------
    categories: [
        { id: 1, name: 'Development', icon: 'fa-code', count: 1240 },
        { id: 2, name: 'Design', icon: 'fa-paint-brush', count: 680 },
        { id: 3, name: 'Marketing', icon: 'fa-chart-line', count: 920 },
        { id: 4, name: 'Data Science', icon: 'fa-database', count: 540 },
        { id: 5, name: 'Customer Support', icon: 'fa-headset', count: 780 },
        { id: 6, name: 'Security', icon: 'fa-shield-alt', count: 410 },
        { id: 7, name: 'AI & ML', icon: 'fa-robot', count: 320 },
        { id: 8, name: 'Finance', icon: 'fa-file-invoice', count: 560 }
    ],

    // ---------- COMPANIES ----------
    companies: [
        {
            id: 1,
            name: 'Google',
            logo: 'images/companies/google.png',
            openPositions: 45,
            description: 'Google is a global technology leader focused on improving the ways people connect with information.',
            industry: 'Technology',
            location: 'Mountain View, CA',
            website: 'https://google.com',
            size: '10000+ employees',
            founded: 1998,
            culture: ['Innovation', 'Diversity', 'Sustainability'],
            benefits: ['Health insurance', '401(k) matching', 'Free meals', 'Onsite gym']
        },
        {
            id: 2,
            name: 'Microsoft',
            logo: 'images/companies/microsoft.png',
            openPositions: 32,
            description: 'Microsoft empowers every person and organization on the planet to achieve more.',
            industry: 'Technology',
            location: 'Redmond, WA',
            website: 'https://microsoft.com',
            size: '10000+ employees',
            founded: 1975,
            culture: ['Growth mindset', 'Inclusion', 'Innovation'],
            benefits: ['Health coverage', 'Stock options', 'Tuition reimbursement', 'Flexible work']
        },
        {
            id: 3,
            name: 'Amazon',
            logo: 'images/companies/amazon.png',
            openPositions: 58,
            description: 'Amazon is guided by four principles: customer obsession rather than competitor focus, passion for invention, commitment to operational excellence, and long-term thinking.',
            industry: 'E-commerce & Technology',
            location: 'Seattle, WA',
            website: 'https://amazon.com',
            size: '10000+ employees',
            founded: 1994,
            culture: ['Customer obsession', 'Invent and simplify', 'Learn and be curious'],
            benefits: ['Health benefits', 'Stock grants', 'Parental leave', 'Career development']
        },
        {
            id: 4,
            name: 'Apple',
            logo: 'images/companies/apple.png',
            openPositions: 27,
            description: 'Apple designs the best products in the world — and we\'re looking for the best people to help us.',
            industry: 'Technology & Design',
            location: 'Cupertino, CA',
            website: 'https://apple.com',
            size: '10000+ employees',
            founded: 1976,
            culture: ['Innovation', 'Excellence', 'Privacy'],
            benefits: ['Health insurance', 'Stock purchase plan', 'Education reimbursement', 'Fitness centers']
        },
        {
            id: 5,
            name: 'Spotify',
            logo: 'images/companies/spotify.png',
            openPositions: 19,
            description: 'Spotify transformed music listening forever — now we\'re transforming the audio experience.',
            industry: 'Music & Audio Technology',
            location: 'Stockholm, Sweden',
            website: 'https://spotify.com',
            size: '5000-10000 employees',
            founded: 2006,
            culture: ['Creative', 'Agile', 'User-focused'],
            benefits: ['Flexible work', 'Wellness allowance', 'Parental leave', 'Stock options']
        },
        {
            id: 6,
            name: 'Netflix',
            logo: 'images/companies/netflix.png',
            openPositions: 14,
            description: 'Netflix is the world\'s leading streaming entertainment service with over 200 million paid memberships.',
            industry: 'Entertainment & Technology',
            location: 'Los Gatos, CA',
            website: 'https://netflix.com',
            size: '5000-10000 employees',
            founded: 1997,
            culture: ['Freedom & responsibility', 'Context not control', 'High performance'],
            benefits: ['Health plans', 'Stock options', 'Parental leave', 'Unlimited vacation']
        }
    ],

    // ---------- JOBS ----------
    jobs: [
        {
            id: 1,
            title: 'Senior Frontend Developer',
            company: 'TechFlow Inc.',
            companyLogo: 'images/logos/company-a.png',
            location: 'Remote',
            type: 'Full-time',
            salaryMin: 120000,
            salaryMax: 160000,
            currency: 'USD',
            postedAt: '2026-06-28',
            description: 'We are looking for a passionate Senior Frontend Developer to join our remote team. You will build scalable, high-performance web applications using modern JavaScript frameworks.',
            responsibilities: [
                'Develop and maintain complex frontend applications using React and TypeScript',
                'Collaborate with designers and backend engineers to deliver seamless user experiences',
                'Optimize application performance and ensure cross-browser compatibility',
                'Participate in code reviews and mentor junior developers'
            ],
            requirements: [
                '5+ years of experience in frontend development',
                'Strong proficiency in React, TypeScript, and Next.js',
                'Experience with state management (Redux, Zustand)',
                'Solid understanding of CSS, Flexbox, and Grid',
                'Excellent communication and collaboration skills'
            ],
            skills: ['React', 'TypeScript', 'Next.js', 'CSS', 'Redux', 'Jest'],
            benefits: ['Competitive salary', 'Remote work', 'Health insurance', '401(k)', 'Unlimited PTO'],
            experience: 'Senior',
            category: 'Development',
            isFeatured: true,
            isBookmarked: false
        },
        {
            id: 2,
            title: 'Product Designer',
            company: 'Creative Studio',
            companyLogo: 'images/logos/company-b.png',
            location: 'New York, NY',
            type: 'Full-time',
            salaryMin: 90000,
            salaryMax: 120000,
            currency: 'USD',
            postedAt: '2026-06-27',
            description: 'We are seeking a creative Product Designer to join our design team. You will lead the design of intuitive and beautiful products that delight users.',
            responsibilities: [
                'Create user-centered designs from concept to pixel-perfect delivery',
                'Conduct user research and usability testing',
                'Develop and maintain design systems',
                'Collaborate with product managers and engineers'
            ],
            requirements: [
                '3+ years of experience in product design',
                'Proficiency in Figma and design systems',
                'Strong portfolio showcasing UX/UI work',
                'Understanding of accessibility and inclusive design',
                'Excellent visual design skills'
            ],
            skills: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'User Research'],
            benefits: ['Health insurance', 'Flexible hours', 'Creative environment', 'Professional development'],
            experience: 'Mid-Level',
            category: 'Design',
            isFeatured: true,
            isBookmarked: false
        },
        {
            id: 3,
            title: 'DevOps Engineer',
            company: 'CloudSphere',
            companyLogo: 'images/logos/company-c.png',
            location: 'Austin, TX',
            type: 'Full-time',
            salaryMin: 130000,
            salaryMax: 170000,
            currency: 'USD',
            postedAt: '2026-06-26',
            description: 'We are looking for a DevOps Engineer to help us build and maintain our cloud infrastructure. You will work on automating deployments, monitoring, and scaling our applications.',
            responsibilities: [
                'Design and implement CI/CD pipelines',
                'Manage cloud infrastructure on AWS',
                'Monitor system performance and troubleshoot issues',
                'Implement security best practices'
            ],
            requirements: [
                '4+ years of experience in DevOps or SRE',
                'Strong experience with AWS, Kubernetes, and Terraform',
                'Knowledge of scripting languages (Python, Bash)',
                'Understanding of Linux systems and networking',
                'Excellent problem-solving skills'
            ],
            skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'Python', 'CI/CD'],
            benefits: ['Competitive salary', 'Equity', 'Remote options', 'Health insurance', 'Paid certifications'],
            experience: 'Senior',
            category: 'Development',
            isFeatured: true,
            isBookmarked: false
        },
        {
            id: 4,
            title: 'Data Analyst',
            company: 'DataViz Labs',
            companyLogo: 'images/logos/company-d.png',
            location: 'Chicago, IL',
            type: 'Full-time',
            salaryMin: 85000,
            salaryMax: 110000,
            currency: 'USD',
            postedAt: '2026-06-25',
            description: 'We are seeking a Data Analyst to help us turn data into actionable insights. You will work with large datasets and create visualizations that drive business decisions.',
            responsibilities: [
                'Analyze large datasets and identify trends',
                'Build dashboards and reports using Tableau',
                'Collaborate with stakeholders to define KPIs',
                'Ensure data quality and consistency'
            ],
            requirements: [
                '2+ years of experience in data analytics',
                'Proficiency in SQL and Python',
                'Experience with Tableau or similar visualization tools',
                'Strong analytical and problem-solving skills',
                'Excellent communication skills'
            ],
            skills: ['SQL', 'Python', 'Tableau', 'Data Visualization', 'Statistics'],
            benefits: ['Health insurance', '401(k)', 'Flexible hours', 'Training budget'],
            experience: 'Mid-Level',
            category: 'Data Science',
            isFeatured: true,
            isBookmarked: false
        },
        {
            id: 5,
            title: 'Backend Engineer (Node.js)',
            company: 'API Wizards',
            companyLogo: 'images/logos/company-e.png',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salaryMin: 140000,
            salaryMax: 180000,
            currency: 'USD',
            postedAt: '2026-06-24',
            description: 'We are looking for a Backend Engineer to build and scale our APIs. You will work on microservices, databases, and real-time systems.',
            responsibilities: [
                'Develop robust backend services using Node.js and Express',
                'Design and optimize database schemas (PostgreSQL, MongoDB)',
                'Implement authentication and authorization',
                'Ensure high availability and performance'
            ],
            requirements: [
                '5+ years of backend development experience',
                'Strong expertise in Node.js and Express',
                'Experience with SQL and NoSQL databases',
                'Knowledge of RESTful APIs and microservices architecture',
                'Familiarity with Docker and cloud platforms'
            ],
            skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
            benefits: ['Competitive salary', 'Stock options', 'Health insurance', 'Home office stipend'],
            experience: 'Senior',
            category: 'Development',
            isFeatured: false,
            isBookmarked: false
        },
        {
            id: 6,
            title: 'Marketing Manager',
            company: 'GrowthFuel',
            companyLogo: 'images/logos/company-f.png',
            location: 'Remote',
            type: 'Full-time',
            salaryMin: 95000,
            salaryMax: 130000,
            currency: 'USD',
            postedAt: '2026-06-23',
            description: 'We are looking for a Marketing Manager to lead our digital marketing strategy. You will drive brand awareness and customer acquisition.',
            responsibilities: [
                'Develop and execute marketing campaigns',
                'Manage SEO, SEM, and social media strategies',
                'Analyze marketing performance metrics',
                'Lead a team of marketing specialists'
            ],
            requirements: [
                '5+ years of marketing experience',
                'Strong understanding of digital marketing channels',
                'Experience with analytics tools (Google Analytics)',
                'Excellent communication and leadership skills',
                'Creative and data-driven mindset'
            ],
            skills: ['SEO', 'SEM', 'Content Marketing', 'Google Analytics', 'Leadership'],
            benefits: ['Remote work', 'Health insurance', 'Performance bonuses', 'Professional growth'],
            experience: 'Senior',
            category: 'Marketing',
            isFeatured: false,
            isBookmarked: false
        },
        {
            id: 7,
            title: 'AI Research Scientist',
            company: 'Neural Labs',
            companyLogo: 'images/logos/company-g.png',
            location: 'Boston, MA',
            type: 'Full-time',
            salaryMin: 150000,
            salaryMax: 200000,
            currency: 'USD',
            postedAt: '2026-06-22',
            description: 'We are seeking an AI Research Scientist to push the boundaries of machine learning. You will work on cutting-edge research and apply it to real-world problems.',
            responsibilities: [
                'Conduct research in machine learning and deep learning',
                'Publish findings in top conferences',
                'Develop prototypes and proof-of-concepts',
                'Collaborate with engineering teams for product integration'
            ],
            requirements: [
                'PhD in Computer Science or related field',
                'Strong publications in ML/AI',
                'Proficiency in Python and deep learning frameworks (PyTorch, TensorFlow)',
                'Excellent mathematical and analytical skills',
                'Passion for innovation'
            ],
            skills: ['Python', 'PyTorch', 'TensorFlow', 'Deep Learning', 'NLP', 'Computer Vision'],
            benefits: ['Competitive salary', 'Research budget', 'Flexible hours', 'Relocation assistance'],
            experience: 'Expert',
            category: 'AI & ML',
            isFeatured: false,
            isBookmarked: false
        },
        {
            id: 8,
            title: 'Customer Support Specialist',
            company: 'SupportHub',
            companyLogo: 'images/logos/company-h.png',
            location: 'Remote',
            type: 'Full-time',
            salaryMin: 50000,
            salaryMax: 70000,
            currency: 'USD',
            postedAt: '2026-06-21',
            description: 'We are looking for a Customer Support Specialist to help our users with their questions and issues. You will be the voice of our company.',
            responsibilities: [
                'Respond to customer inquiries via chat, email, and phone',
                'Troubleshoot technical issues and escalate when necessary',
                'Maintain a knowledge base of common issues',
                'Provide feedback to product teams'
            ],
            requirements: [
                '1+ years of customer support experience',
                'Excellent written and verbal communication',
                'Problem-solving skills',
                'Empathy and patience',
                'Familiarity with helpdesk software (Zendesk, Intercom)'
            ],
            skills: ['Communication', 'Empathy', 'Troubleshooting', 'Zendesk'],
            benefits: ['Remote work', 'Health insurance', 'Career growth', 'Paid training'],
            experience: 'Entry Level',
            category: 'Customer Support',
            isFeatured: false,
            isBookmarked: false
        }
    ],

    // ---------- TESTIMONIALS ----------
    testimonials: [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'Product Manager',
            company: 'Google',
            avatar: 'images/testimonials/user-1.jpg',
            content: 'HireHub made my job search effortless. I found my dream role at a top company in just two weeks!',
            rating: 5
        },
        {
            id: 2,
            name: 'David Chen',
            role: 'Senior Engineer',
            company: 'Amazon',
            avatar: 'images/testimonials/user-2.jpg',
            content: 'The best job portal I\'ve ever used. The filters and recommendations are spot on.',
            rating: 5
        },
        {
            id: 3,
            name: 'Emily Rodriguez',
            role: 'CTO',
            company: 'TechFlow Inc.',
            avatar: 'images/testimonials/user-3.jpg',
            content: 'I hired three amazing developers through HireHub. The quality of candidates is outstanding.',
            rating: 5
        }
    ],

    // ---------- FAQ ITEMS ----------
    faq: [
        {
            question: 'How do I create an account?',
            answer: 'Click the "Sign Up" button on the top right corner of the page. Fill in your details, verify your email, and you\'re ready to start applying for jobs.'
        },
        {
            question: 'Is HireHub free to use?',
            answer: 'Yes! HireHub is completely free for job seekers. You can browse jobs, apply, and track your applications at no cost.'
        },
        {
            question: 'How do I apply for a job?',
            answer: 'Browse the job listings, click on a job you\'re interested in, and hit the "Apply Now" button. Follow the instructions to submit your application.'
        },
        {
            question: 'Can companies post jobs for free?',
            answer: 'Companies can post jobs with a free basic listing. For enhanced visibility and premium features, we offer paid plans with additional benefits.'
        }
    ],

    // ---------- RESOURCES (blog posts / tips) ----------
    resources: [
        {
            id: 1,
            title: 'How to Write a Standout Resume in 2026',
            tag: 'Resume',
            image: 'images/hero/resume-tips.png',
            excerpt: 'Learn the secrets to crafting a resume that gets noticed by recruiters.',
            link: '404.html'
        },
        {
            id: 2,
            title: '10 Common Interview Questions & Answers',
            tag: 'Interview',
            image: 'images/hero/interview-tips.png',
            excerpt: 'Prepare for your next interview with these expert tips and sample answers.',
            link: '404.html'
        },
        {
            id: 3,
            title: 'Mastering Remote Work: Productivity Guide',
            tag: 'Remote Work',
            image: 'images/hero/remote-work.png',
            excerpt: 'Stay productive and connected while working from anywhere in the world.',
            link: '404.html'
        }
    ],

    // ---------- USER (for demo) ----------
    user: {
        isLoggedIn: false,
        name: 'Guest',
        email: '',
        bookmarks: [] // array of job IDs
    }
};

// Expose DATA globally for other scripts to access
window.DATA = DATA;

// Optional: export for module use if needed in future
// export default DATA;