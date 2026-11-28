import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Cloud, Code2, Database, Download, Github, Layers3, Linkedin, Mail, MapPin, Menu, ShieldCheck, X } from 'lucide-react';
import { career, caseStudies, skills } from './content';

const email = 'dhaneshravi@gmail.com';
const linkedin = 'https://www.linkedin.com/in/dhaneshkumar-vaidyasalaparampil-b8b89215/';
const github = 'https://github.com/dhaneshravi';
const skillIcons = [Code2, Database, Cloud, Layers3, Code2, ShieldCheck];
const cvUrl = `${import.meta.env.BASE_URL}Dhaneshkumar_CV.docx`;

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  };
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="ambient ambient-one" aria-hidden="true" />
    <header className="site-header"><div className="container nav-inner">
      <a href="#home" className="wordmark" aria-label="Dhaneshkumar — home" onClick={closeMenu}><span className="logo-bracket">&lt;</span>DV<span className="logo-bracket">/&gt;</span><span className="logo-dot">.</span></a>
      <nav id="main-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation" onKeyDown={e => { if (e.key === 'Escape') { closeMenu(); document.getElementById('menu-toggle')?.focus(); } }}>
        <a href="#work" onClick={closeMenu}>Selected work</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#expertise" onClick={closeMenu}>Expertise</a><a href="#about" onClick={closeMenu}>About</a><a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <ArrowUpRight size={14} aria-hidden="true" /></a>
      </nav>
      <button id="menu-toggle" className="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
    </div></header>
    <main id="main-content">
      <section id="home" className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy"><div className="eyebrow"><span className="status-dot" aria-hidden="true" /> WIESBADEN, GERMANY</div>
          <p className="hero-intro">Hi, I’m Dhaneshkumar.</p><h1 id="hero-title">Senior .NET<br /><span className="gradient-text">Backend Engineer</span></h1>
          <p className="hero-subtitle">I build secure, reliable enterprise applications with <strong>C#, ASP.NET Core, Azure and SQL Server</strong> — with React and TypeScript when the work extends to the frontend.</p>
          <p className="hero-proof"><strong>12+ years</strong> across Germany, India and the UAE.</p>
          <div className="hero-actions"><a className="btn btn-primary" href="#experience">View experience <ArrowRight size={17} aria-hidden="true" /></a><a className="btn btn-outline" href={cvUrl} download>Download CV <Download size={17} aria-hidden="true" /></a></div>
          <p className="download-format">CV download · Word (.docx)</p>
          <div className="hero-social"><a href={linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a><a href={github}><Github size={17} aria-hidden="true" /> GitHub</a><a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" /> Email</a></div>
        </div>
        <div className="hero-visual"><div className="portrait-frame">
          {photoFailed ? <div className="portrait-placeholder"><div className="portrait-monogram">DV</div><span>DHANESHKUMAR</span></div> : <img className="portrait-photo" src={`${import.meta.env.BASE_URL}photo.jpg`} width="300" height="375" fetchPriority="high" alt="Dhaneshkumar Vaidyasalaparampil" onError={() => setPhotoFailed(true)} />}
        </div><div className="portrait-caption"><strong>Dhaneshkumar</strong><span>Vaidyasalaparampil</span><span><MapPin size={13} aria-hidden="true" /> Wiesbaden, Germany</span></div></div>
      </section>
      <section className="metrics-band" aria-label="Availability and working preferences"><div className="container hiring-grid">
        <div><ShieldCheck size={19} aria-hidden="true" /><div><strong>No sponsorship required</strong><span>Permanent residence in Germany</span></div></div>
        <div><Check size={19} aria-hidden="true" /><div><strong>Available January 2027</strong><span>From the second week</span></div></div>
        <div><MapPin size={19} aria-hidden="true" /><div><strong>Remote or suitable hybrid</strong><span>Across Germany · International collaboration</span></div></div>
      </div></section>
      <section id="work" className="section container" aria-labelledby="work-title">
        <div className="section-heading"><div><p className="section-kicker">SELECTED ENGINEERING CONTRIBUTIONS</p><h2 id="work-title">The problems.<br /><em>The engineering behind them.</em></h2></div><p>Selected contributions to commercial applications. Each case shows my work, the approach and the result.</p></div>
        <div className="project-grid">{caseStudies.map((study, i) => <article className={`project-card${i === 0 ? ' featured' : ''}`} key={study.title}>
          <div className="case-content"><div className="project-head"><span className="project-number">0{i + 1}</span><span className="project-type">{study.category}</span></div><h3>{study.title}</h3><p className="case-challenge">{study.challenge}</p><div className="case-outcome"><Check size={17} aria-hidden="true" /><p>{study.outcome}</p></div><div className="project-tags">{study.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          <details className="case-details"><summary>Engineering approach <ArrowRight size={16} aria-hidden="true" /></summary><div><p>{study.approach}</p></div></details>
        </article>)}</div>
        <p className="work-disclosure"><ShieldCheck size={16} aria-hidden="true" /> Anonymised professional case studies. These describe individual contributions within engineering teams; commercial source code and customer details remain private.</p>
      </section>
      <section id="experience" className="section section-shaded" aria-labelledby="experience-title"><div className="container">
        <div className="section-heading"><div><p className="section-kicker">PROFESSIONAL EXPERIENCE</p><h2 id="experience-title">Enterprise software.<br /><em>International experience.</em></h2></div><p>Hands-on delivery across healthcare, financial services, retail and enterprise integrations.</p></div>
        <div className="timeline">{career.map((item, i) => <article className={`timeline-item${i === 0 ? ' current-role' : ''}`} key={item.company}>
          <div className="timeline-left"><span>{item.period}</span>{i === 0 && <span className="role-label">CURRENT ROLE</span>}</div><div className="timeline-body"><div className="timeline-title"><div><h3>{item.role}</h3><span className="company-name">{item.company}</span></div><span className="timeline-place"><MapPin size={14} aria-hidden="true" />{item.place}</span></div><p>{item.summary}</p><ul className="career-highlights">{item.highlights.map(point => <li key={point}>{point}</li>)}</ul></div>
        </article>)}</div>
      </div></section>
      <section id="expertise" className="section container" aria-labelledby="expertise-title">
        <div className="section-heading"><div><p className="section-kicker">TECHNICAL EXPERTISE</p><h2 id="expertise-title">Backend depth.<br /><em>Full-stack capability.</em></h2></div><p>My core is .NET application engineering, supported by database, Azure and frontend experience.</p></div>
        <div className="skills-grid">{skills.map((skill, i) => { const Icon = skillIcons[i]; return <article className="skill-card" key={skill.title}><div className="skill-card-top"><div className="skill-icon"><Icon size={22} aria-hidden="true" /></div><span>0{i + 1}</span></div><h3>{skill.title}</h3><div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div><p className="skill-description">{skill.description}</p></article>; })}</div>
        <details className="additional-skills"><summary>Integration, production operations & additional tools</summary><div className="additional-grid"><div><h3>Enterprise integration</h3><p>REST APIs, WCF, Windows Services, Oracle Fusion HCM and scheduled synchronisation. Practical exposure to HL7v2 / MLLP.</p></div><div><h3>Delivery & operations</h3><p>Git, Azure DevOps, CI/CD, production deployments, release validation, monitoring and incident investigation.</p></div><div><h3>Additional experience</h3><p>ASP.NET MVC, Web Forms, ADO.NET, SSIS, SSRS, RDLC, Jenkins, Bitbucket, Jira, Confluence and Power Automate.</p><p>Working exposure to Azure Service Bus and Azure Front Door.</p></div></div></details>
      </section>
      <section id="about" className="section section-shaded" aria-labelledby="about-title"><div className="container about-section"><div className="section-side"><span className="section-index">ABOUT ME</span><span className="side-line" aria-hidden="true" /></div><div className="about-content"><p className="section-kicker">HOW I WORK</p><h2 id="about-title">Build carefully.<br /><em>Own the follow-through.</em></h2><div className="about-columns"><p>I’m a hands-on senior engineer with over 12 years of international experience. I enjoy making complex business workflows dependable — from technical solution design and implementation to testing, releases and production troubleshooting.</p><p>My recent work in Germany centres on a multi-tenant healthcare SaaS platform. I contribute across backend development, database performance, secure migrations and React interfaces, while supporting code reviews, documentation and developer mentoring.</p></div><p className="ai-note">I also use AI-assisted development tools, including Claude, to support development and problem-solving. Engineering judgement, validation, code review and testing remain essential.</p>
        <div className="credentials"><div><span className="credentials-label">EDUCATION</span><strong>B.Tech. · Information Technology</strong><span>Cochin University of Science and Technology, India</span></div><div><span className="credentials-label">CERTIFICATION</span><strong>Microsoft Certified: Azure Fundamentals</strong><span>Microsoft</span></div><div><span className="credentials-label">LANGUAGES</span><strong>English · Professional working proficiency</strong><span>German · A2, actively learning<br />Malayalam · Native<br />Hindi · Working knowledge</span></div></div>
      </div></div></section>
      <section id="contact" className="contact-section container" aria-labelledby="contact-title"><div className="contact-eyebrow"><span className="status-dot" aria-hidden="true" /> AVAILABLE FROM JANUARY 2027</div><h2 id="contact-title">Looking for a senior<br /><em>.NET backend engineer?</em></h2><p>I’m interested in backend-focused roles and .NET + React full-stack opportunities across Germany. I work professionally in English and am actively improving my German (A2), with strong motivation to continue learning.</p><p className="contact-preferences">Remote or suitable hybrid · Permanent German residency · No sponsorship required</p><div className="contact-actions"><a className="btn btn-primary" href={`mailto:${email}`}>Email me <ArrowUpRight size={18} aria-hidden="true" /></a><a className="btn btn-outline" href={linkedin}><Linkedin size={17} aria-hidden="true" /> Connect on LinkedIn</a><button className="btn btn-outline" onClick={copyEmail}>{copied ? <Check size={17} aria-hidden="true" /> : <Mail size={17} aria-hidden="true" />} Copy email</button></div><p className="copy-status" role="status" aria-live="polite">{copied ? 'Email address copied.' : ''}</p><a className="contact-email" href={`mailto:${email}`}>{email}</a></section>
    </main>
    <footer><div className="container footer-inner"><a className="footer-brand" href="#home" aria-label="Dhaneshkumar — back to top">&lt;DV/&gt;<span>.</span></a><p>© {new Date().getFullYear()} Dhaneshkumar Vaidyasalaparampil</p><div className="footer-links"><a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a><a href="#home">Back to top <ArrowRight size={15} aria-hidden="true" /></a></div></div></footer>
  </>;
}
