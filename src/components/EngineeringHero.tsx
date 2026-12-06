import {Circuits,CodeEditor} from "./EngineeringScene";
import Link from "next/link";
import { Portrait } from "./Personal";

const areas = [
  ["Python", "Programming"], ["AI / ML", "Learning"],
  ["C / C++", "Development"], ["Research", "Thesis Track"],
];
const destinations = [
  ["/projects", "</>", "Software Projects", "Applications and case studies"],
  ["/research", "◎", "AI Research Lab", "Questions, methods and evidence"],
  ["/playground", "⌁", "Engineering Lab", "Interactive CSE simulations"],
];

function Arrow(){return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13L13 3M4 3h9v9"/></svg>}

export function EngineeringHero() {
  return <>
    <section className="engineering-hero">
      <Circuits/><div className="hero-introduction">
        <p className="technical-label">Computer Science &amp; Engineering</p>
        <p className="hero-name">Istiaque Ahmed</p>
        <h1>Engineering<br/><em>the future.</em></h1>
        <strong className="disciplines">Software Development · AI · Data Science</strong>
        <p className="hero-description">I turn ideas into working software and explore how AI can address real-world problems. I’m studying CSE at ULAB with a major in Data Science.</p>
      </div>
      <figure className="profile-interface">
        <div className="profile-frame"><Portrait/></div>
        <div className="profile-nodes">{areas.map(([title,detail])=><div key={title}><strong>{title}</strong><small>{detail}</small></div>)}</div>
        <figcaption>Computer Science Student / Data Science</figcaption>
      </figure>
      <div className="hero-actions actions"><Link className="button primary" href="/projects">Explore my work <Arrow/></Link><Link className="button secondary" href="/about">About me</Link><Link className="text-link" href="/research">Research Lab <Arrow/></Link></div>
      <CodeEditor/>
    </section>
    <div className="destinations">{destinations.map(([url,icon,title,detail])=><Link key={url} href={url}><span className="destination-icon" aria-hidden="true">{icon}</span><div><strong>{title}</strong><small>{detail}</small></div><span aria-hidden="true"><Arrow/></span></Link>)}</div>
    <div className="interest-links"><Link href="/research/computer-vision">Computer Vision</Link><Link href="/research/ai-for-sustainability">AI for Sustainability</Link><Link href="/education">Phitron AI/ML Batch 2 · Thesis Track in progress</Link></div>
  </>;
}
