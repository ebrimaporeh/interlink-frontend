import {
  Globe,
  Zap,
  Monitor,
  Palette,
  Code,
  Shield,
  Target,
  Users,
  Award,
  UserCheck,
  MonitorSmartphone,
  BookOpen,
  Briefcase,
  GraduationCap,
  BarChart,
  Rocket,

  Terminal,

  BookOpenCheck,
  MapPin,
  Phone,
  Mail,
  Clock,

  MessageCircle,
  Sparkles,
  Home,
  Info,
  BookCopy,
  Images,
  PenTool,
  Users2,
  Contact,

} from 'lucide-react';
import { FaFacebook, FaYoutube, FaLinkedin, FaTiktok, FaInstagram, FaTwitter} from 'react-icons/fa';

// ── NAVIGATION ───────────────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Home',    href: '#home', icon: Home },
  { label: 'About',   href: '#about', icon: Info },
  { label: 'Courses', href: '#courses', icon: BookCopy },
  { label: 'Gallery', href: '#gallery', icon: Images },
  { label: 'Blog',    href: '#blog', icon: PenTool },
  { label: 'Team',    href: '#team', icon: Users2 },
  { label: 'Contact', href: '#contact', icon: Contact },
];

// ── HERO ──────────────────────────────────────────────────────────────────────
export const heroStats = [
  { num: '1,200', suffix: '+', label: 'Graduates' },
  { num: '12',    suffix: '+', label: 'Programs' },
  { num: '98',    suffix: '%', label: 'Satisfaction' },
];

export const heroModules = [
  { icon: GraduationCap, title: 'Certificate Program',  status: 'Completed',  done: true },
  { icon: Monitor, title: 'Diploma in computer literacy',   status: 'Completed',  done: true },
  { icon: Zap, title: 'Advance diploma in computer literacy',         status: 'In Progress', done: false },
];

// ── ABOUT ─────────────────────────────────────────────────────────────────────
export const aboutIconCards = [
  { icon: Monitor, label: 'IT Fundamentals' },
  { icon: Palette, label: 'Graphic Design' },
  { icon: Code, label: 'Web Development' },
  { icon: Shield, label: 'Cybersecurity' },
];

export const aboutValues = [
  {
    icon: Target,
    title: 'Mission-Driven Education',
    desc: 'Our programs are crafted to align with real employer needs, ensuring graduates are work-ready from day one.',
  },
  {
    icon: Users,
    title: 'Inclusive & Accessible',
    desc: 'We believe great education should be within reach for everyone, regardless of background or prior experience.',
  },
  {
    icon: Award,
    title: 'Accredited Certificates',
    desc: 'Our qualifications are nationally recognized, giving graduates a competitive edge in the job market.',
  },
];

// ── WHY CHOOSE US ─────────────────────────────────────────────────────────────
export const whyCards = [
  {
    icon: UserCheck,
    title: 'Expert Instructors',
    desc: 'Learn from certified professionals with years of hands-on industry experience and a passion for teaching.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Modern Facilities',
    desc: 'Fully equipped computer labs, high-speed internet, and up-to-date software tools for an optimal learning environment.',
  },
  {
    icon: BookOpen,
    title: 'Industry Curriculum',
    desc: 'Programs designed in collaboration with industry partners to ensure skills remain relevant and immediately applicable.',
  },
  {
    icon: Briefcase,
    title: 'Career Support',
    desc: 'Dedicated career services, CV workshops, and job placement assistance to help you land your first or next role.',
  },
];

// ── COURSES ───────────────────────────────────────────────────────────────────
export const courseFilters = [
  { label: 'All Programs',  value: 'all' },
  { label: 'Certificate',   value: 'certificate' },
  { label: 'Diploma',       value: 'diploma' },
  { label: 'Programming',   value: 'programming' },
  { label: 'Design',        value: 'design' },
  { label: 'English',       value: 'english' },
  { label: 'Short Courses', value: 'shortcourse' },
];

export const courses = [
  {
    id: 1,
    category: 'certificate',
    bannerClass: 'banner-certificate',
    bannerIcon: GraduationCap,
    tagClass: 'tag-certificate',
    tagLabel: 'Certificate',
    duration: '3 Months',
    title: 'Certificate in Computer Literacy',
    desc: 'Master the essentials of computing: operating systems, productivity suites, internet skills, and basic networking fundamentals.',
    modules: ['Windows OS', 'MS Office', 'Internet', 'Email'],
    price: 'D3,500',
  },
  {
    id: 2,
    category: 'diploma',
    bannerClass: 'banner-diploma',
    bannerIcon: BarChart,
    tagClass: 'tag-diploma',
    tagLabel: 'Diploma',
    duration: '6 Months',
    title: 'Diploma in IT & Business Computing',
    desc: 'A comprehensive diploma blending information technology with practical business applications and project management fundamentals.',
    modules: ['Databases', 'Networking', 'Spreadsheets', 'Presentations'],
    price: 'D6,000',
  },
  {
    id: 3,
    category: 'diploma',
    bannerClass: 'banner-advanced',
    bannerIcon: Rocket,
    tagClass: 'tag-advanced',
    tagLabel: 'Advanced Diploma',
    duration: '12 Months',
    title: 'Advanced Diploma in Information Technology',
    desc: 'A deep-dive advanced qualification covering hardware, software engineering, networking, and systems administration.',
    modules: ['System Admin', 'Cloud Computing', 'Linux'],
    price: 'D10,500',
  },
  {
    id: 4,
    category: 'programming',
    bannerClass: 'banner-programming',
    bannerIcon: Globe,
    tagClass: 'tag-programming',
    tagLabel: 'Programming',
    duration: '5 Months',
    title: 'Web Development Bootcamp',
    desc: 'Build modern, responsive websites and web apps with HTML, CSS, JavaScript and popular frameworks like React.',
    modules: ['HTML/CSS', 'JavaScript', 'React', 'Node.js'],
    price: 'D7,500',
  },
  {
    id: 5,
    category: 'programming',
    bannerClass: 'banner-programming',
    bannerIcon: Terminal,
    tagClass: 'tag-programming',
    tagLabel: 'Programming',
    duration: '4 Months',
    title: 'Python Programming Essentials',
    desc: 'From fundamentals to practical applications — learn Python for data analysis, automation, and scripting.',
    modules: ['Python 3', 'Data Structures', 'Automation'],
    price: 'D6,500',
  },
  {
    id: 6,
    category: 'design',
    bannerClass: 'banner-design',
    bannerIcon: Palette,
    tagClass: 'tag-design',
    tagLabel: 'Design',
    duration: '4 Months',
    title: 'Professional Graphic Design',
    desc: 'Master Adobe Creative Suite and develop a strong design portfolio with real-world brand and print projects.',
    modules: ['Photoshop', 'Illustrator', 'InDesign', 'Branding'],
    price: 'D6,000',
  },
  {
    id: 7,
    category: 'english',
    bannerClass: 'banner-english',
    bannerIcon: BookOpenCheck,
    tagClass: 'tag-english',
    tagLabel: 'English',
    duration: '3 Months',
    title: 'English Language Course',
    desc: 'Develop strong written and spoken English skills for professional environments, academic settings, and daily communication.',
    modules: ['Grammar', 'Business Writing', 'Speaking'],
    price: 'D4,000',
  },
  {
    id: 8,
    category: 'shortcourse',
    bannerClass: 'banner-shortcourse',
    bannerIcon: Zap,
    tagClass: 'tag-shortcourse',
    tagLabel: 'Short Course',
    duration: '6 Weeks',
    title: 'Typing & MS Office Essentials',
    desc: 'Build speed and accuracy in typing while mastering the complete Microsoft Office productivity suite used in every workplace.',
    modules: ['Word', 'Excel', 'PowerPoint', 'Typing'],
    price: 'D2,500',
  },
  {
    id: 9,
    category: 'shortcourse',
    bannerClass: 'banner-advanced',
    bannerIcon: Shield,
    tagClass: 'tag-shortcourse',
    tagLabel: 'Short Course',
    duration: '8 Weeks',
    title: 'Cybersecurity Awareness',
    desc: 'Understand online threats, safe browsing habits, data protection best practices, and how to secure personal and business systems.',
    modules: ['Threat Detection', 'Data Privacy', 'Password Security'],
    price: 'D3,000',
  },
];

// ── GALLERY ───────────────────────────────────────────────────────────────────
export const galleryItems = [
  { type: 'image', src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80', alt: 'Students in computer lab',  caption: 'Computer Lab',        sub: '50+ modern workstations' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80', alt: 'Students collaborating',    caption: 'Collaboration',       sub: 'Group learning sessions' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80', alt: 'Coding class',              caption: 'Coding Class',        sub: 'Hands-on programming' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80', alt: 'Graduation ceremony',       caption: 'Graduation Day',      sub: 'Celebrating our graduates' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80', alt: 'Design workshop',           caption: 'Design Workshop',     sub: 'Creative sessions in action' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80', alt: 'Instructor teaching',       caption: 'Expert Instruction',  sub: 'Industry-certified tutors' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80', alt: 'Programming session',       caption: 'Web Dev Bootcamp',    sub: 'Building real projects' },
  {
    type: 'video',
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    poster: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=80',
    caption: 'Campus Tour',
    sub: 'See our facilities',
  },
  { type: 'image', src: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=600&q=80', alt: 'Study groups',           caption: 'Study Groups',        sub: 'Peer-to-peer learning' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80', alt: 'Team work',             caption: 'Team Projects',       sub: 'Real-world experience' },
  {
    type: 'video',
    src: 'https://www.w3schools.com/html/movie.mp4',
    poster: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80',
    caption: 'Student Life',
    sub: 'A day at Interlink',
  },
  { type: 'image', src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&q=80', alt: 'Certificate ceremony', caption: 'Certificate Ceremony', sub: 'Moments of achievement' },
];

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    text: '"The Web Development Bootcamp completely changed my career. I landed a job as a junior developer just two months after completing the course. The instructors are outstanding."',
    name: 'Fatou Jallow',
    course: 'Web Development Bootcamp',
    avatarBg: '#94BDD1',
    initial: 'F',
  },
  {
    id: 2,
    text: '"I started with zero computer knowledge and graduated with a full diploma. Interlink\'s teaching style is patient, practical, and incredibly effective. I\'m now working in IT support."',
    name: 'Modou Sanneh',
    course: 'Diploma in IT & Business Computing',
    avatarBg: '#83adc1',
    initial: 'M',
  },
  {
    id: 3,
    text: '"The graphic design program was well-structured and immediately applicable. I now freelance for three companies and have grown my own studio. Best decision I ever made."',
    name: 'Aminata Barry',
    course: 'Professional Graphic Design',
    avatarBg: '#6a9db0',
    initial: 'A',
  },
];

// ── BLOG ──────────────────────────────────────────────────────────────────────
export const blogPosts = [
  {
    id: 1,
    bgGradient: 'linear-gradient(135deg,#083750,#94BDD1)',
    emoji: Sparkles,
    tagLabel: 'Career Tips',
    tagStyle: { background: 'var(--accent-light)', color: 'var(--primary)' },
    date: 'Apr 28, 2025',
    title: '5 Essential Tech Skills Employers Are Looking for in 2025',
    excerpt: 'The job market is evolving fast. Here are the most in-demand digital skills that will give you a competitive edge this year and beyond.',
    authorInitial: 'K',
    authorBg: 'rgba(8,55,80,0.12)',
    authorColor: 'var(--primary)',
    authorName: 'Kebba Marong',
    readTime: '5 min read',
  },
  {
    id: 2,
    bgGradient: 'linear-gradient(135deg,#083750,#4a7a8a)',
    emoji: Globe,
    tagLabel: 'Web Dev',
    tagStyle: { background: 'rgba(40,150,80,0.08)', color: '#1a6a30' },
    date: 'Apr 14, 2025',
    title: 'Why Every Business Needs a Mobile-Friendly Website in 2025',
    excerpt: 'Mobile internet usage now accounts for over 60% of all web traffic. Here\'s why responsive design is no longer optional for any business.',
    authorInitial: 'L',
    authorBg: 'rgba(40,150,80,0.15)',
    authorColor: '#1a6a30',
    authorName: 'Lamin Fatty',
    readTime: '4 min read',
  },
  {
    id: 3,
    bgGradient: 'linear-gradient(135deg,#2a1800,#7a5010)',
    emoji: GraduationCap,
    tagLabel: 'College News',
    tagStyle: { background: 'rgba(180,100,20,0.08)', color: '#7a4010' },
    date: 'Mar 30, 2025',
    title: 'Interlink Celebrates Record 300 Graduates at Annual Ceremony',
    excerpt: 'This year\'s graduation ceremony was our biggest yet, with 300 students receiving their certificates and diplomas across all programs.',
    authorInitial: 'A',
    authorBg: 'rgba(180,100,20,0.15)',
    authorColor: '#7a4010',
    authorName: 'Admin Team',
    readTime: '3 min read',
  },
];

// ── TEAM ──────────────────────────────────────────────────────────────────────
export const teamMembers = [
  {
    id: 1,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    name: 'Mr. Momodou Darboe',
    role: 'CEO & Founder',
    subjects: ['Certificate', 'Advanced Diploma', 'Leadership'],
    bio: 'Visionary leader with 15+ years in digital education',
  },
  {
    id: 2,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    name: 'Mr. Alpha Bah',
    role: 'Senior IT Instructor',
    subjects: ['Diploma', 'Certificate', 'Networking'],
    bio: 'Certified IT professional specializing in network infrastructure',
  },
  {
    id: 3,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    name: 'Mr. Amadou Manneh',
    role: 'Lead Design Instructor',
    subjects: ['Certificate', 'Graphic Design', 'UI/UX'],
    bio: 'Award-winning designer with expertise in Adobe Creative Suite',
  },
  {
    id: 4,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    name: 'Mr. Musa Jallow',
    role: 'Programming Instructor',
    subjects: ['Web Development', 'Python', 'JavaScript'],
    bio: 'Full-stack developer passionate about teaching coding',
  },
  {
    id: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    name: 'Mr. Lamin Sillah',
    role: 'IT Support Specialist',
    subjects: ['Hardware', 'System Admin', 'Troubleshooting'],
    bio: 'Hardware expert with 8 years of hands-on experience',
  },
  {
    id: 6,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80',
    name: 'Mr. Omar Ceesay',
    role: 'Cybersecurity Instructor',
    subjects: ['Security', 'Ethical Hacking', 'Data Protection'],
    bio: 'Certified ethical hacker training the next security experts',
  },
];

// ── CONTACT ───────────────────────────────────────────────────────────────────
export const contactInfo = [
  { icon: MapPin, label: 'Address', value: '2nd Floor, Opposite Nice Building, Tabokoto' },
  { icon: Phone, label: 'Phone',   value: '+220 7777 104' },
  { icon: Mail, label: 'Email',   value: 'info@interlinkglobal.edu' },
  { icon: Clock, label: 'Hours',   value: 'Mon–Sat: 8am – 6pm' },
];

export const contactProgramOptions = [
  'Select a program…',
  'Certificate in Computer Literacy',
  'Diploma in IT',
  'Advanced Diploma in IT',
  'Web Development Bootcamp',
  'Python Programming Essentials',
  'Professional Graphic Design',
  'English Language Course',
  'Typing & MS Office Essentials',
  'Cybersecurity Awareness',
  'Other / General Inquiry',
];

// ── FOOTER ────────────────────────────────────────────────────────────────────
export const footerPrograms = [
  { label: 'Certificate Program',  href: '#courses' },
  { label: 'Diploma Program',      href: '#courses' },
  { label: 'Advanced Diploma',     href: '#courses' },
  { label: 'Programming Courses',  href: '#courses' },
  { label: 'Graphic Design',       href: '#courses' },
  { label: 'English Language',     href: '#courses' },
];

export const footerQuickLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Blog',     href: '#blog' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact',  href: '#contact' },
];

export const footerContact = [
  { label: 'Main Street, City Center',     href: '#' },
  { label: '+220 000 0000',                href: 'tel:+220000000' },
  { label: 'info@interlinkglobal.edu',     href: 'mailto:info@interlinkglobal.edu' },
  { label: 'Mon–Fri: 8am – 6pm',          href: '#' },
];

export const footerSocial = [
  { icon: FaFacebook, label: 'f', title: 'Facebook', href: '#' },
  { icon: FaTwitter, label: '𝕏', title: 'Twitter', href: '#' },
  { icon: FaInstagram, label: '📷', title: 'Instagram', href: '#' },
  { icon: MessageCircle, label: '💬', title: 'WhatsApp', href: '#' },
];