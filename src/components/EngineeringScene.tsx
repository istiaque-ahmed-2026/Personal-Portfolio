import {useEffect, useRef} from "react";

const traces = [
  "M315 24H515L545 54H690V94H785", "M410 376H540V320H630L681 269H758",
  "M753 66V38H943L974 69H1062", "M766 338V377H1036V345H1172",
  "M912 182H1037L1080 139H1210", "M520 143H616V191H720",
];

export function Circuits() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(()=>{
    const scene = ref.current?.closest<HTMLElement>(".engineering-hero");
    if (!scene) return;
    let visible = false;
    const saveData = (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData;
    const sync = ()=>{scene.dataset.animate = String(visible && !document.hidden && !saveData)};
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    observer.observe(scene);
    document.addEventListener("visibilitychange",sync);
    return ()=>{observer.disconnect();document.removeEventListener("visibilitychange",sync)};
  },[]);
  return <svg ref={ref} className="circuit-field" aria-hidden="true" viewBox="0 0 1200 410" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="currentColor">{traces.map(d=><g key={d}><path d={d}/><path className="signal" d={d} pathLength="100"/></g>)}
      <path d="M590 78l80 30 52-56 60 65-112-9 36 81-116-111m116 111 76-72"/>
      <rect x="1042" y="240" width="74" height="40" rx="6"/>
    </g>
    <g fill="currentColor">{[[590,78],[670,108],[722,52],[782,117],[706,189],[690,94],[630,320],[1036,345]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3"/>)}</g>
    <g fill="currentColor" fontFamily="monospace" fontSize="13"><text x="1050" y="265">AI / CSE</text><text x="457" y="75">01001001</text><text x="956" y="324">model.forward(x)</text></g>
  </svg>;
}

const sample = [
  'class IstiaqueAhmed:', '    department = "CSE"', '    university = "ULAB"',
  '    major = "Data Science"', '    focus = ["AI", "ML", "Research"]',
  '    status = "Always learning"', '', '    def build(self):',
  '        return "Useful software"', '', 'if __name__ == "__main__":',
  '    print(IstiaqueAhmed().build())',
];
export function CodeEditor() {
  return <details className="code-editor">
    <summary><span className="window-lights" aria-hidden="true">● ● ●</span><strong>istiaque.py</strong><span className="editor-toggle">View code</span><code className="editor-preview"><b>class</b> IstiaqueAhmed:<br/>&nbsp;&nbsp;&nbsp;&nbsp;major = <em>"Data Science"</em></code></summary>
    <pre><code>{sample.map((line,i)=><span className="code-line" key={i} style={{animationDelay:i*0.08+"s"}}><i aria-hidden="true">{i+1}</i>{line.split(/("[^"]*"|\b(?:class|def|return|if|print)\b)/).map((part,j)=><span key={j} className={part.startsWith('"')?"string":/^(class|def|return|if|print)$/.test(part)?"keyword":undefined}>{part}</span>)}{"\n"}</span>)}</code></pre>
    <div className="terminal-output"><small>Illustrative terminal output</small><code>$ python istiaque.py<br/>Useful software</code></div>
  </details>;
}
