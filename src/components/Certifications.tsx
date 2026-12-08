import {useState} from "react";
import {credentials,credentialCategories} from "../data/credentials";
import {links} from "../data/content";
const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
const dateLabel=(d:string)=>months[Number(d.slice(5,7))-1]+" "+d.slice(0,4);
export function Certifications(){
 const [category,setCategory]=useState("All");
 const [expanded,setExpanded]=useState(false);
 const matching=credentials.filter(c=>category==="All"||c.category===category);
 const visible=expanded?matching:matching.slice(0,4);
 return <section className="engineering-section credential-section" id="certifications" aria-labelledby="certifications-heading">
  <span className="eyebrow">Learning beyond the classroom</span>
  <h2 id="certifications-heading">Certifications &amp; Achievements</h2>
  <p className="credential-intro">Course certificates, competition participation and professional development.</p>
  <div className="credential-summary"><span><strong>{credentials.length}</strong> credentials</span><span><strong>{credentialCategories.length}</strong> categories</span><span><strong>2024–26</strong> learning journey</span></div>
  <div className="credential-filters" role="group" aria-label="Filter credentials">{["All",...credentialCategories].map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setExpanded(false)}}>{c}</button>)}</div>
  <p className="small" aria-live="polite">Showing {visible.length} of {matching.length} credentials</p>
  <div className="credential-grid">{visible.map(c=><article className="plain-card credential-card" key={c.title}>
    <div className="credential-top"><span className="credential-mark" aria-hidden="true">{c.issuer.split(" ").slice(0,2).map(w=>w[0]).join("")}</span><span className="credential-category">{c.category}</span></div>
    <h3>{c.title}</h3><p>{c.issuer}</p><time dateTime={c.issuedDate}>{dateLabel(c.issuedDate)}</time>
    <details><summary>View details</summary><p>Listed in LinkedIn certifications. {c.credentialUrl?"Credential link available.":"Individual verification link not yet available."}</p>{c.certificateImage&&<a href={c.certificateImage}>View certificate image</a>}{c.credentialUrl&&<a href={c.credentialUrl} target="_blank" rel="noopener noreferrer">View credential ↗</a>}</details>
  </article>)}</div>
  {matching.length>4&&<button type="button" className="button secondary credential-more" aria-expanded={expanded} onClick={()=>setExpanded(v=>!v)}>{expanded?"Show fewer credentials":"View all "+matching.length+" credentials"}</button>}
  <p className="small">Participation certificates are not competition wins. Original certificate images and individual verification links have not yet been supplied.</p>
  <a className="text-link" href={links.LinkedIn+"details/certifications/"} target="_blank" rel="noopener noreferrer">Explore certifications on LinkedIn ↗</a>
  <style jsx>{`
   .credential-section{scroll-margin-top:100px;margin-top:50px}
   .credential-intro{color:var(--muted);max-width:65ch}
   .credential-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:20px 0}
   .credential-summary>span{display:flex;flex-direction:column;gap:5px;padding:14px;border:1px solid var(--border);border-radius:10px;background:var(--soft);color:var(--muted);font-size:13px;overflow-wrap:anywhere}
   .credential-summary strong{font-size:clamp(18px,3vw,28px);color:var(--accent)}
   .credential-filters{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
   .credential-filters button{background:var(--bg);color:var(--ink);border:1px solid var(--border);border-radius:8px;padding:9px 12px;font:inherit;min-height:44px;cursor:pointer}
   .credential-filters button[aria-pressed=true]{background:var(--accent);color:var(--bg);border-color:var(--accent);font-weight:700}
   .credential-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;margin:15px 0}
   .credential-card{display:flex;flex-direction:column;gap:9px;min-width:0;overflow-wrap:anywhere;transition:border-color .2s}
   .credential-card:hover{border-color:var(--accent)}
   .credential-top{display:flex;align-items:center;gap:10px;justify-content:space-between}
   .credential-mark{display:grid;place-items:center;min-width:44px;height:44px;border-radius:9px;background:var(--soft);border:1px solid var(--border);font-weight:800;color:var(--accent)}
   .credential-category{font-size:12px;color:var(--muted);text-align:right}
   .credential-card h3,.credential-card p{margin:0}
   .credential-card time{font-size:13px;color:var(--muted)}
   .credential-card details{margin-top:auto;border-top:1px solid var(--border);padding-top:10px;font-size:14px}
   .credential-card summary{cursor:pointer;color:var(--accent);min-height:40px;padding:8px 0}
   .credential-card summary:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
   .credential-card details p{margin:8px 0;color:var(--muted)}
   .credential-more{margin:8px 0 18px;cursor:pointer}
   @media(max-width:640px){.credential-grid{grid-template-columns:minmax(0,1fr)}.credential-summary>span{padding:9px}.credential-filters button{font-size:13px}}
   @media(prefers-reduced-motion:reduce){.credential-card{transition:none}}
   html[data-motion=paused] .credential-card{transition:none}
  `}</style>
 </section>
}
