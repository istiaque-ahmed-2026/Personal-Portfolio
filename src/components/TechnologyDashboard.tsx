import Link from "next/link";

const groups = [
  {icon:"{ }", name:"Programming", tools:"Python · C · C++ · Java · RISC-V Assembly", detail:"From high-level Python to processor instructions, these languages express how a computer solves a problem.", link:"/academic", action:"Explore academic work"},
  {icon:"◎", name:"Artificial intelligence", tools:"Machine Learning · Deep Learning · Computer Vision", detail:"Models learn patterns from examples. Computer vision applies those patterns to images.", link:"/research", action:"Visit the research lab"},
  {icon:"▦", name:"CS fundamentals", tools:"Operating Systems · Databases · Microprocessors · Microcontrollers", detail:"Explore how computers schedule work, store records and run instructions on hardware.", link:"/playground", action:"Try the CPU scheduler"},
  {icon:"</>", name:"Web and tools", tools:"HTML · CSS · JavaScript · SQL · Git · GitHub · Linux · Vercel", detail:"These tools cover the path from building a web interface and querying data to tracking changes and deploying an application.", link:"/projects", action:"Browse software projects"},
  {icon:"▷", name:"Creation", tools:"Canva · YouTube SEO", detail:"Design and search help learners discover programming videos and understand what each lesson covers.", link:"/creator", action:"Explore Zero Days Code"},
];
export function TechnologyDashboard(){
  return <section className="technology-dashboard"><p className="technical-label">Engineering toolkit</p><h2>Technology stack</h2><div className="technology-groups">{groups.map(g=><details key={g.name}><summary><span className="tool-symbol" aria-hidden="true">{g.icon}</span><span><strong>{g.name}</strong><small>{g.tools}</small></span></summary><div><p>{g.detail}</p><Link className="text-link" href={g.link}>{g.action} ↗</Link></div></details>)}</div></section>;
}
