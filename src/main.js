import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';

const h = React.createElement;

const products = [
  {
    name: 'Starter Business Website',
    price: '$499+',
    tag: 'Best for new brands',
    description: 'A fast, mobile-friendly business website with service pages, SEO basics, contact forms, and launch support.'
  },
  {
    name: 'E-commerce Store',
    price: '$1,200+',
    tag: 'Sell online',
    description: 'A conversion-focused storefront layout for products, featured offers, customer trust sections, and checkout handoff.'
  },
  {
    name: 'Custom Web App / SaaS',
    price: 'Custom',
    tag: 'Scale operations',
    description: 'Secure dashboards, portals, CRM/ERP workflows, API integrations, automation, and reporting for growing companies.'
  }
];

const services = [
  'Modern secure websites',
  'Mobile app experiences',
  'SaaS platforms',
  'ERP & CRM systems',
  'Digital marketing',
  'SEO content strategy',
  'Video landing pages',
  'Portfolio websites'
];

const portfolio = [
  {
    title: 'Growth Website System',
    type: 'Web Development',
    metric: 'SEO-ready pages',
    copy: 'Premium landing pages designed to build trust, explain offers clearly, and convert visitors into leads.'
  },
  {
    title: 'Sales Automation Portal',
    type: 'CRM / ERP',
    metric: 'Lead workflow',
    copy: 'Admin-friendly workflows for inquiries, quotes, customer records, and follow-up reminders.'
  },
  {
    title: 'Creator Commerce Hub',
    type: 'E-commerce + Media',
    metric: 'Products + blogs + video',
    copy: 'A single branded platform to sell products, publish articles, and showcase YouTube content.'
  }
];

const posts = [
  { title: 'Why a professional website converts better than a social profile', category: 'Growth', minutes: '5 min read' },
  { title: 'How CRM and automation help small teams move faster', category: 'Operations', minutes: '7 min read' },
  { title: 'Checklist: launch a mobile-friendly website that feels premium', category: 'Web Design', minutes: '4 min read' }
];

const videos = [
  { title: 'Welcome to SMAHWEB', desc: 'Introduce your company, services, promise, and client results.' },
  { title: 'Lost in the Digital Maze?', desc: 'Explain how websites, apps, SaaS, ERP, CRM, and marketing work together.' },
  { title: 'Professional Websites That Convert', desc: 'Show how better copy, structure, speed, and design produce better leads.' }
];

function Icon({ children }) {
  return h('span', { className: 'icon', 'aria-hidden': 'true' }, children);
}

function LogoMark() {
  return h('div', { className: 'logo-mark', 'aria-label': 'SMAHWEB logo' }, h('span', null, 'S'), h('i'));
}

function SectionTitle({ icon, eyebrow, title }) {
  return h(
    'div',
    { className: 'section-title' },
    h(Icon, null, icon),
    h('div', null, h('p', { className: 'eyebrow' }, eyebrow), h('h2', null, title))
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [admin, setAdmin] = useState({ username: '', password: '' });
  const [adminMessage, setAdminMessage] = useState('');
  const year = useMemo(() => new Date().getFullYear(), []);
  const navItems = ['Products', 'Portfolio', 'Blog', 'Videos', 'Forms', 'Contact', 'Admin'];

  function handleAdminLogin(event) {
    event.preventDefault();
    if (admin.username === 'smahweb_admin' && admin.password === 'ChangeMe!2026') {
      setAdminMessage('Demo admin unlocked. Add a backend before production so passwords are never checked in the browser.');
      return;
    }
    setAdminMessage('Invalid demo credentials. Try username smahweb_admin and password ChangeMe!2026.');
  }

  return h(
    React.Fragment,
    null,
    h(
      'header',
      { className: 'site-header' },
      h('a', { className: 'brand', href: '#top' }, h(LogoMark), h('span', null, 'SMAHWEB')),
      h(
        'nav',
        { className: menuOpen ? 'open' : '' },
        navItems.map((item) => h('a', { key: item, href: `#${item.toLowerCase()}`, onClick: () => setMenuOpen(false) }, item))
      ),
      h('button', { className: 'menu-button', type: 'button', onClick: () => setMenuOpen(!menuOpen), 'aria-label': 'Toggle navigation' }, menuOpen ? '×' : '☰')
    ),
    h(
      'main',
      { id: 'top' },
      h(
        'section',
        { className: 'hero section-pad' },
        h(
          'div',
          { className: 'hero-copy' },
          h('p', { className: 'eyebrow' }, h(Icon, null, '✦'), ' Web, mobile, SaaS, ERP, CRM & digital marketing'),
          h('h1', null, 'A professional SMAHWEB website you can run, view, and customize.'),
          h('p', { className: 'lead' }, 'Sell your products, publish blogs, showcase YouTube videos, capture form submissions, display contact information, and present your company portfolio in one polished React website.'),
          h('div', { className: 'hero-actions' }, h('a', { className: 'btn primary', href: '#forms' }, 'Start a project ', h(Icon, null, '→')), h('a', { className: 'btn ghost', href: '#portfolio' }, 'View portfolio')),
          h('div', { className: 'trust-row' }, h('span', null, h(Icon, null, '◈'), ' Secure-first'), h('span', null, h(Icon, null, '◎'), ' Mobile-friendly'), h('span', null, h(Icon, null, '⌕'), ' SEO-ready'))
        ),
        h('div', { className: 'hero-card' }, h(LogoMark), h('h2', null, 'Modern websites that help businesses grow online.'), h('p', null, 'Use this starter as your public website now, then connect real payments, CMS, CRM, and authentication when you are ready.'))
      ),
      h('section', { className: 'section-pad strip' }, h('h2', null, 'What SMAHWEB can offer'), h('div', { className: 'service-grid' }, services.map((service, index) => h('div', { className: 'pill', key: service }, h(Icon, null, '✓'), ` ${String(index + 1).padStart(2, '0')} — ${service}`))))),
      h('section', { id: 'products', className: 'section-pad' }, h(SectionTitle, { icon: '▤', eyebrow: 'Products', title: 'Sell packages and custom solutions' }), h('div', { className: 'cards three' }, products.map((product) => h('article', { className: 'card', key: product.name }, h('span', { className: 'tag' }, product.tag), h('h3', null, product.name), h('p', null, product.description), h('strong', null, product.price), h('a', { href: '#forms' }, 'Request this package'))))),
      h('section', { id: 'portfolio', className: 'section-pad dark' }, h(SectionTitle, { icon: '▣', eyebrow: 'Portfolio', title: 'Showcase company work' }), h('div', { className: 'cards three' }, portfolio.map((item) => h('article', { className: 'portfolio-card', key: item.title }, h('span', null, item.type), h('h3', null, item.title), h('p', null, item.copy), h('b', null, item.metric))))),
      h('section', { id: 'blog', className: 'section-pad' }, h(SectionTitle, { icon: '✎', eyebrow: 'Blog', title: 'Publish insights and rank in search' }), h('div', { className: 'cards three' }, posts.map((post) => h('article', { className: 'card blog', key: post.title }, h('span', null, post.category), h('h3', null, post.title), h('p', null, post.minutes), h('a', { href: '#contact' }, 'Discuss this topic'))))),
      h('section', { id: 'videos', className: 'section-pad media' }, h(SectionTitle, { icon: '▶', eyebrow: 'YouTube', title: 'Feature videos and reels' }), h('div', { className: 'cards three' }, videos.map((video) => h('article', { className: 'video-card', key: video.title }, h('div', null, h(Icon, null, '▶')), h('h3', null, video.title), h('p', null, video.desc))))),
      h('section', { id: 'forms', className: 'section-pad form-section' }, h('div', null, h('p', { className: 'eyebrow' }, 'Forms page'), h('h2', null, 'Capture leads, quote requests, and product interest.'), h('p', null, 'This front-end form is ready for you to connect to email, a CRM, Google Sheets, or a custom backend API.')), h('form', { className: 'lead-form' }, h('input', { placeholder: 'Your name' }), h('input', { placeholder: 'Email address' }), h('select', { defaultValue: '' }, h('option', { value: '', disabled: true }, 'What do you need?'), h('option', null, 'Website'), h('option', null, 'E-commerce'), h('option', null, 'CRM / ERP'), h('option', null, 'Digital marketing')), h('textarea', { placeholder: 'Tell us about your project' }), h('button', { type: 'button', className: 'btn primary' }, 'Submit inquiry'))),
      h('section', { id: 'contact', className: 'section-pad contact' }, h('div', null, h('p', { className: 'eyebrow' }, 'Contact'), h('h2', null, 'Ready to grow online?'), h('p', null, 'Contact SMAHWEB for a professional website, app, CRM, ERP, or digital growth system.')), h('div', { className: 'contact-grid' }, h('a', { href: 'tel:+923064321269' }, h(Icon, null, '☎'), ' +92 306 4321269'), h('a', { href: 'https://smahweb.com' }, h(Icon, null, '◎'), ' smahweb.com'), h('a', { href: 'mailto:hello@smahweb.com' }, h(Icon, null, '✉'), ' hello@smahweb.com'), h('a', { href: 'https://www.instagram.com/smah.web' }, h(Icon, null, '◉'), ' @smah.web'))),
      h('section', { id: 'admin', className: 'section-pad admin' }, h('div', { className: 'admin-panel' }, h('div', null, h(Icon, null, '▦'), h('p', { className: 'eyebrow' }, 'Admin page'), h('h2', null, 'Secure admin login concept'), h('p', null, 'This demo validates credentials in the browser only. For production, add a backend, HTTPS, hashed passwords, secure sessions, MFA, and role-based permissions.')), h('form', { onSubmit: handleAdminLogin }, h('input', { value: admin.username, onChange: (event) => setAdmin({ ...admin, username: event.target.value }), placeholder: 'Username' }), h('input', { type: 'password', value: admin.password, onChange: (event) => setAdmin({ ...admin, password: event.target.value }), placeholder: 'Password' }), h('button', { className: 'btn primary' }, h(Icon, null, '🔒'), ' Login'), adminMessage && h('p', { className: 'admin-msg' }, adminMessage))))
    ),
    h('footer', null, h(LogoMark), h('p', null, `© ${year} SMAHWEB. Designed to sell products, publish content, showcase portfolio, and capture leads.`), h('a', { href: '#top' }, 'Back to top'))
  );
}

createRoot(document.getElementById('root')).render(h(App));
