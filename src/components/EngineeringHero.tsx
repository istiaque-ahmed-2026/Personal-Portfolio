import {Circuits,CodeEditor} from "./EngineeringScene";
import Link from "next/link";
import { Portrait } from "./Personal";

const areas = [
  ["Python", "Programming"], ["AI / ML", "Learning"],
  ["C / C++", "Development"], ["Research", "Thesis Track"],
];

function Arrow(){return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13L13 3M4 3h9v9"/></svg>}

export function EngineeringHero() {
  return <>
    <section className="engineering-hero">
      <Circuits/><div className="hero-introduction">
        <p className="technical-label">Computer Science &amp; Engineering</p>
        <h1>Istiaque<br/><em>Ahmed.</em></h1>
        <strong className="disciplines">CSE Undergraduate · AI/ML · Data Science</strong>
        <p className="hero-description">Building practical software, exploring AI and sharing what I learn.</p>
      </div>
      <figure className="profile-interface">
        <div className="profile-frame"><Portrait/></div>
        <div className="profile-nodes">{areas.map(([title,detail])=><div key={title}><strong>{title}</strong><small>{detail}</small></div>)}</div>
        <figcaption>Computer Science Student / Data Science</figcaption>
      </figure>
      <div className="hero-actions actions"><Link className="button primary" href="/projects">Explore my work <Arrow/></Link><Link className="button secondary" href="/about">About me</Link></div>
      <CodeEditor/>
    </section>
  </>;
}
