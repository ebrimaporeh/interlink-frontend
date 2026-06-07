// ============================================================
// Data adapter/transform functions
// Maps API response shapes to the static data shapes the UI expects.
// Always keep data.js as the permanent fallback source.
// ============================================================

import { BookOpen, GraduationCap, BarChart, Rocket, Globe, Terminal, Palette, Zap, Shield, BookOpenCheck } from 'lucide-react';

// ────────────────────────────────────────────────────────────
// AVATAR BACKGROUND PALETTE (deterministic from id)
// ────────────────────────────────────────────────────────────
const AVATAR_BG_PALETTE = [
  '#94BDD1',
  '#83adc1',
  '#6a9db0',
  '#5a8fa0',
  '#4b8090',
  '#3d7080',
];

// ────────────────────────────────────────────────────────────
// BLOG GRADIENT PALETTE (deterministic from index)
// ────────────────────────────────────────────────────────────
const BLOG_GRADIENTS = [
  'linear-gradient(135deg,#083750,#94BDD1)',
  'linear-gradient(135deg,#083750,#4a7a8a)',
  'linear-gradient(135deg,#2a1800,#7a5010)',
  'linear-gradient(135deg,#083750,#2d6a7a)',
  'linear-gradient(135deg,#1a0a3a,#4a3a8a)',
  'linear-gradient(135deg,#0a2a10,#2a6a30)',
];

// ────────────────────────────────────────────────────────────
// TAG STYLE PALETTE for blog posts (deterministic from index)
// ────────────────────────────────────────────────────────────
const BLOG_TAG_STYLES = [
  { background: 'var(--accent-light)', color: 'var(--primary)' },
  { background: 'rgba(40,150,80,0.08)', color: '#1a6a30' },
  { background: 'rgba(180,100,20,0.08)', color: '#7a4010' },
  { background: 'rgba(80,40,160,0.08)', color: '#4a2090' },
  { background: 'rgba(20,100,180,0.08)', color: '#1a4a9a' },
  { background: 'rgba(160,20,20,0.08)', color: '#901010' },
];

// ────────────────────────────────────────────────────────────
// COURSE LEVEL MAPS
// ────────────────────────────────────────────────────────────
const LEVEL_LABEL_MAP = {
  certificate: 'Certificate',
  diploma: 'Diploma',
  advanced_diploma: 'Advanced Diploma',
  short_course: 'Short Course',
  programming: 'Programming',
  design: 'Design',
  english: 'English',
};

const LEVEL_TAG_CLASS_MAP = {
  certificate: 'tag-certificate',
  diploma: 'tag-diploma',
  advanced_diploma: 'tag-advanced',
  short_course: 'tag-shortcourse',
  programming: 'tag-programming',
  design: 'tag-design',
  english: 'tag-english',
};

const LEVEL_BANNER_CLASS_MAP = {
  certificate: 'banner-certificate',
  diploma: 'banner-diploma',
  advanced_diploma: 'banner-advanced',
  short_course: 'banner-shortcourse',
  programming: 'banner-programming',
  design: 'banner-design',
  english: 'banner-english',
};

const LEVEL_BANNER_ICON_MAP = {
  certificate: GraduationCap,
  diploma: BarChart,
  advanced_diploma: Rocket,
  short_course: Zap,
  programming: Globe,
  design: Palette,
  english: BookOpenCheck,
};

// Derive category slug from level for filtering
const LEVEL_CATEGORY_MAP = {
  certificate: 'certificate',
  diploma: 'diploma',
  advanced_diploma: 'diploma',
  short_course: 'shortcourse',
  programming: 'programming',
  design: 'design',
  english: 'english',
};

// ────────────────────────────────────────────────────────────
// TRANSFORMS
// ────────────────────────────────────────────────────────────

/**
 * Transform API team member to static shape.
 * API:    { id, name, position, bio, image, email, linkedin, facebook, twitter, expertise[] }
 * Static: { id, name, role, bio, avatar, subjects[] }
 */
export function transformTeamMember(m) {
  return {
    id: m.id,
    name: m.name,
    role: m.position || '',
    bio: m.bio || '',
    avatar: m.image || '',
    subjects: Array.isArray(m.expertise) ? m.expertise : [],
    // Preserve extra fields that pages may use
    email: m.email,
    linkedin: m.linkedin,
    facebook: m.facebook,
    twitter: m.twitter,
  };
}

/**
 * Transform API testimonial to static shape.
 * API:    { id, name, course, content, rating, image }
 * Static: { id, name, course, text, avatarBg, initial }
 */
export function transformTestimonial(t) {
  const idx = typeof t.id === 'number' ? t.id : 0;
  return {
    id: t.id,
    name: t.name,
    course: t.course || '',
    text: t.content || '',
    avatarBg: AVATAR_BG_PALETTE[idx % AVATAR_BG_PALETTE.length],
    initial: t.name ? t.name[0].toUpperCase() : '?',
    rating: t.rating,
    image: t.image,
  };
}

/**
 * Transform API blog post to static shape.
 * API:    { id, title, slug, excerpt, featured_image, author, read_time, views, likes,
 *           is_featured, published_at, category_name, formatted_date }
 * Static: { id, bgGradient, emoji, tagLabel, tagStyle, date, title, excerpt,
 *           authorInitial, authorBg, authorColor, authorName, readTime }
 *
 * @param {object} p   - API blog post object
 * @param {number} idx - index in the array (for deterministic palette)
 */
export function transformBlogPost(p, idx = 0) {
  const paletteIdx = idx % BLOG_GRADIENTS.length;
  const tagStyle = BLOG_TAG_STYLES[paletteIdx];
  const authorName = typeof p.author === 'string' ? p.author : (p.author?.name || '');
  const authorInitial = authorName ? authorName[0].toUpperCase() : '?';
  const authorBg = `rgba(${8 + paletteIdx * 20},${55 + paletteIdx * 10},${80 + paletteIdx * 15},0.12)`;

  return {
    id: p.id,
    slug: p.slug,
    bgGradient: BLOG_GRADIENTS[paletteIdx],
    emoji: BookOpen,   // Lucide icon as fallback
    tagLabel: p.category_name || 'Blog',
    tagStyle,
    date: p.formatted_date || p.published_at || '',
    title: p.title || '',
    excerpt: p.excerpt || '',
    authorInitial,
    authorBg,
    authorColor: tagStyle.color,
    authorName,
    readTime: p.read_time ? `${p.read_time} min read` : '',
    // Extra fields useful on BlogPage
    image: p.featured_image || '',
    views: p.views || 0,
    likes: p.likes || 0,
    is_featured: p.is_featured || false,
    category: p.category_name || '',
    authorAvatar: p.author_avatar || '',
    authorRole: p.author_role || '',
    tags: Array.isArray(p.tags) ? p.tags : [],
    content: p.content || '',
  };
}

/**
 * Transform API course to static shape.
 * API:    { id, title, slug, level, short_description, duration, price, image,
 *           is_featured, category_name, category_slug }
 * Static: { id, category, bannerClass, bannerIcon, tagClass, tagLabel, duration,
 *           title, desc, modules, price }
 */
export function transformCourse(c) {
  const level = c.level || 'certificate';
  const normalizedLevel = level.replace(/-/g, '_').toLowerCase();

  return {
    id: c.id,
    slug: c.slug,
    category: LEVEL_CATEGORY_MAP[normalizedLevel] || normalizedLevel,
    bannerClass: LEVEL_BANNER_CLASS_MAP[normalizedLevel] || 'banner-certificate',
    bannerIcon: LEVEL_BANNER_ICON_MAP[normalizedLevel] || GraduationCap,
    tagClass: LEVEL_TAG_CLASS_MAP[normalizedLevel] || 'tag-certificate',
    tagLabel: LEVEL_LABEL_MAP[normalizedLevel] || c.category_name || level,
    duration: c.duration || '',
    title: c.title || '',
    desc: c.short_description || '',
    // API doesn't return modules list; use empty or derive from title
    modules: Array.isArray(c.modules) ? c.modules : [],
    price: c.price || '',
    image: c.image || '',
    is_featured: c.is_featured || false,
    category_name: c.category_name || '',
    category_slug: c.category_slug || '',
  };
}

/**
 * Transform API gallery item to static shape.
 * API:    { id, title, caption, description, media_type, image, video_url,
 *           video_thumbnail, is_featured, likes }
 * Static: { type, src, poster, caption, sub }
 */
export function transformGalleryItem(item) {
  const isVideo = item.media_type === 'video';
  return {
    id: item.id,
    type: item.media_type || 'image',
    src: isVideo ? (item.video_url || '') : (item.image || ''),
    poster: item.video_thumbnail || item.image || '',
    caption: item.title || item.caption || '',
    sub: item.description || '',
    alt: item.title || item.caption || '',
    likes: item.likes || 0,
    is_featured: item.is_featured || false,
  };
}
