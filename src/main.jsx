import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';


const iconMap = { ArrowRight:'→', BriefcaseBusiness:'▣', CheckCircle2:'✓', Facebook:'◉', Film:'▶', Globe2:'◎', LayoutDashboard:'▦', LockKeyhole:'🔒', Mail:'✉', Menu:'☰', PenLine:'✎', Phone:'☎', Search:'⌕', ShieldCheck:'◈', ShoppingBag:'▤', Sparkles:'✦', X:'×', Youtube:'▶' };
function Icon({ name }) { return <span className="icon" aria-hidden="true">{iconMap[name] || '•'}</span>; }

const products = [
  { name: 'Starter Business Website', price: '$499+', tag: 'Best for new brands', description: 'A fast, mobile-friendly brochure website with contact forms, SEO setup, and launch support.' },
  { name: 'E-commerce Store', price: '$1,200+', tag: 'Sell online', description: 'Product catalog, checkout-ready pages, conversion sections, and analytics foundations.' },
  { name: 'Custom Web App / SaaS', price: 'Custom', tag: 'Scale operations', description: 'Secure dashboards, portals, CRM/ERP workflows, APIs, automation, and reporting.' },
];

const services = [
  'Modern secure websites', 'Mobile apps', 'SaaS platforms', 'ERP & CRM solutions', 'Digital marketing', 'SEO content systems', 'Video landing pages', 'Portfolio websites'
];

const portfolio = [
  { title: 'Growth Website System', type: 'Web Development', metric: '90+ Lighthouse target', copy: 'High-performing landing pages for businesses that need trust, speed, and clear calls to action.' },
  { title: 'Sales Automation Portal', type: 'CRM / ERP', metric: '24/7 lead capture', copy: 'Admin-friendly workflows for inquiries, quotes, customer records, and follow-up reminders.' },
  { title: 'Creator Commerce Hub', type: 'E-commerce + Media', metric: 'Products + blogs + video', copy: 'A single branded platform to sell products, publish thought leadership, and embed YouTube content.' },
];

const posts = [
  { title: 'Why a professional website converts better than a social profile', category: 'Growth', minutes: '5 min read' },
  { title: 'How CRM and automation help small teams move faster', category: 'Operations', minutes: '7 min read' },
  { title: 'Checklist: launch a mobile-friendly website that feels premium', category: 'Web Design', minutes: '4 min read' },
];

const videos = [
  { title: 'Welcome to SMAHWEB', desc: 'Modern, secure, mobile-friendly, high-performing websites for growth.' },
  { title: 'Lost in the Digital Maze?', desc: 'Web apps, mobile apps, SaaS, ERP, CRM, and digital marketing that deliver results.' },
  { title: 'Professional Websites That Convert', desc: 'Turn visitors into customers with focused design and clear messaging.' },
];

function LogoMark() {
  return <div className="logo-mark" aria-label="SMAHWEB logo"><span>S</span><i /></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [admin, setAdmin] = useState({ username: '', password: '' });
  const [adminMsg, setAdminMsg] = useState('');
  const navItems = ['Products', 'Portfolio', 'Blog', 'Videos', 'Forms', 'Contact', 'Admin'];
  const year = useMemo(() => new Date().getFullYear(), []);

  function handleAdminLogin(e) {
    e.preventDefault();
    if (admin.username === 'smahweb_admin' && admin.password === 'ChangeMe!2026') {
      setAdminMsg('Demo admin unlocked. Replace this client-side demo with a real backend before production.');
    } else {
      setAdminMsg('Invalid demo credentials. Try username: smahweb_admin and password: ChangeMe!2026');
    }
  }

  return <>
    <header className="site-header">
      <a className="brand" href="#top"><LogoMark /><span>SMAHWEB</span></a>
      <nav className={menuOpen ? 'open' : ''}>{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}</nav>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <Icon name="X" /> : <Icon name="Menu" />}</button>
    </header>

    <main id="top">
      <section className="hero section-pad">
        <div className="hero-copy">
          <p className="eyebrow"><Icon name="Sparkles" /> Web, mobile, SaaS, ERP, CRM & digital marketing</p>
          <h1>Build a premium online home for SMAHWEB that sells, teaches, and showcases your work.</h1>
          <p className="lead">A polished React website for products, blogs, YouTube videos, inquiry forms, contact details, company portfolio, and a secure-admin concept.</p>
          <div className="hero-actions"><a className="btn primary" href="#forms">Start a project <Icon name="ArrowRight" /></a><a className="btn ghost" href="#portfolio">View portfolio</a></div>
          <div className="trust-row"><span><Icon name="ShieldCheck" /> Secure-first</span><span><Icon name="Globe2" /> Mobile-friendly</span><span><Icon name="Search" /> SEO-ready</span></div>
        </div>
        <div className="hero-card"><LogoMark/><h2>Modern websites that help businesses grow online.</h2><p>Based on public SMAHWEB messaging: modern, secure, mobile-friendly, high-performing websites and technology that delivers real results.</p></div>
      </section>

      <section className="section-pad strip"><h2>What SMAHWEB can offer</h2><div className="service-grid">{services.map((s, i) => <div className="pill" key={s}><Icon name="CheckCircle2" /> {String(i+1).padStart(2,'0')} — {s}</div>)}</div></section>

      <section id="products" className="section-pad"><div className="section-title"><Icon name="ShoppingBag" /><div><p className="eyebrow">Products</p><h2>Sell packages and custom solutions</h2></div></div><div className="cards three">{products.map(p => <article className="card" key={p.name}><span className="tag">{p.tag}</span><h3>{p.name}</h3><p>{p.description}</p><strong>{p.price}</strong><a href="#forms">Request this package</a></article>)}</div></section>

      <section id="portfolio" className="section-pad dark"><div className="section-title"><Icon name="BriefcaseBusiness" /><div><p className="eyebrow">Portfolio</p><h2>Showcase company work</h2></div></div><div className="cards three">{portfolio.map(item => <article className="portfolio-card" key={item.title}><span>{item.type}</span><h3>{item.title}</h3><p>{item.copy}</p><b>{item.metric}</b></article>)}</div></section>

      <section id="blog" className="section-pad"><div className="section-title"><Icon name="PenLine" /><div><p className="eyebrow">Blog</p><h2>Publish insights and rank in search</h2></div></div><div className="cards three">{posts.map(post => <article className="card blog" key={post.title}><span>{post.category}</span><h3>{post.title}</h3><p>{post.minutes}</p><a href="#contact">Discuss this topic</a></article>)}</div></section>

      <section id="videos" className="section-pad media"><div className="section-title"><Icon name="Youtube" /><div><p className="eyebrow">YouTube</p><h2>Feature videos and reels</h2></div></div><div className="cards three">{videos.map(video => <article className="video-card" key={video.title}><div><Icon name="Film" /></div><h3>{video.title}</h3><p>{video.desc}</p></article>)}</div></section>

      <section id="forms" className="section-pad form-section"><div><p className="eyebrow">Forms page</p><h2>Capture leads, quote requests, and product interest.</h2><p>Connect this form to your backend, CRM, email marketing tool, or Google Sheets automation.</p></div><form className="lead-form"><input placeholder="Your name"/><input placeholder="Email address"/><select defaultValue=""><option value="" disabled>What do you need?</option><option>Website</option><option>E-commerce</option><option>CRM / ERP</option><option>Digital marketing</option></select><textarea placeholder="Tell us about your project"/><button type="button" className="btn primary">Submit inquiry</button></form></section>

      <section id="contact" className="section-pad contact"><div><p className="eyebrow">Contact</p><h2>Ready to grow online?</h2><p>Contact SMAHWEB for a professional website that converts visitors into customers.</p></div><div className="contact-grid"><a href="tel:+923064321269"><Icon name="Phone" /> +92 306 4321269</a><a href="https://smahweb.com"><Icon name="Globe2" /> smahweb.com</a><a href="mailto:hello@smahweb.com"><Icon name="Mail" /> hello@smahweb.com</a><a href="https://www.instagram.com/smah.web"><Icon name="Facebook" /> @smah.web</a></div></section>

      <section id="admin" className="section-pad admin"><div className="admin-panel"><div><Icon name="LayoutDashboard" /><p className="eyebrow">Admin page</p><h2>Secure admin login concept</h2><p>Important: this demo validates credentials in the browser only. For production, use a server, HTTPS, hashed passwords, sessions, MFA, and role-based permissions.</p></div><form onSubmit={handleAdminLogin}><input value={admin.username} onChange={e=>setAdmin({...admin, username:e.target.value})} placeholder="Username"/><input type="password" value={admin.password} onChange={e=>setAdmin({...admin, password:e.target.value})} placeholder="Password"/><button className="btn primary"><Icon name="LockKeyhole" /> Login</button>{adminMsg && <p className="admin-msg">{adminMsg}</p>}</form></div></section>
    </main>

    <footer><LogoMark/><p>© {year} SMAHWEB. Designed to sell products, publish content, showcase portfolio, and capture leads.</p><a href="#top">Back to top</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
