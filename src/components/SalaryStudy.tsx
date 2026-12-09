import Link from "next/link";
import figures from "../data/salary-figures.json";
import styles from "./SalaryStudy.module.css";

const repo = "https://github.com/istiaque-ahmed-2026/Projects-2026";
const root = "/main/AI-Job-Salary-Analysis";
const file = repo + "/blob" + root + "/";
const stats = [
  ["Original records", "151,445"], ["Attributes", "11"], ["Work years", "2020–2025"],
  ["Missing values", "0"], ["Mean annual salary", "$157,527.46"], ["Median annual salary", "$146,100"]
];
const resources = [
  ["GitHub research documentation", repo + "/tree" + root],
  ["Publication notebook", file + "notebooks/AI-Job-Salary-Analysis.ipynb"],
  ["Dataset source record", file + "dataset/SOURCE.md"],
  ["Methodology and reproduction instructions", file + "methodology/DATA-PREPROCESSING.md"],
  ["All 18 original figures and findings", file + "findings/RESEARCH-FINDINGS.md"],
  ["Academic report overview", "https://github.com/istiaque-ahmed-2026/University-Academic-Works/blob/main/Semester-06/Course-Unverified/Statistics-and-Data-Analysis/Group-Project/Salary-Patterns-Group-Report-Overview.txt"]
];

function Figure({figure}: {figure: typeof figures[number]}) {
  const src = "/research-assets/salary/" + figure.name;
  return <figure className={styles.figure}>
    <h3>{figure.title}</h3>
    <a href={src} aria-label={"Open full-size chart: " + figure.title}>
      <img src={src} width={figure.width} height={figure.height} alt={figure.title} loading={figure.cell === 29 ? "eager" : "lazy"} />
    </a>
    <figcaption>{figure.caption}<small>Original notebook · Cell {figure.cell} · {figure.data}</small></figcaption>
  </figure>;
}

export default function SalaryStudy() {
  return <article className={styles.study}>
    <Link href="/research" className="back">← Research</Link>
    <header className="page-intro"><span className="eyebrow">Academic group research · Data science</span>
      <h1>Investigating Salary Patterns Through Exploratory Data Analysis</h1>
      <p>How do role, experience and work arrangement relate to annual pay? A sixth-semester ULAB group study used Python on Kaggle to compare salary distributions and test how outlier rules change the sample.</p>
      <p className="small">Completed coursework · Statistics and Data Analysis</p>
      <a className="text-link" href={resources[0][1]}>GitHub research documentation ↗</a>
    </header>
    <section><h2>Dataset snapshot</h2><dl className={styles.stats}>{stats.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
    <section><h2>Salary over time</h2><Figure figure={figures[0]}/></section>
    <section><h2>Compensation across groups</h2><div className={styles.grid}>{[1,2,3,9].map(i=><Figure key={i} figure={figures[i]}/>)}</div></section>
    <section><h2>Which roles appear most often, and which pay most?</h2><div className={styles.grid}>{figures.slice(4,6).map(f=><Figure key={f.name} figure={f}/>)}</div></section>
    <section><h2>What changed during cleaning?</h2><p>Cell 16 calculates the interquartile range (IQR = Q3 − Q1) for each original numerical field. A row survives when every value falls between Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Of 151,445 records, 115,591 remained (76.33%) and 35,854 were excluded (23.67%).</p>
      <div className={styles.grid}>{figures.slice(6,8).map(f=><Figure key={f.name} figure={f}/>)}</div>
      <p>Cell 19 starts again from the original data. It repeatedly replaces flagged values with the median of the in-bound values within each field. Its histograms describe a different experiment.</p></section>
    <section><h2>Correlation analysis</h2><Figure figure={figures[8]}/></section>
    <section><h2>Method, contribution and limits</h2><p>The team inspected the Kaggle data, checked missing values, examined outliers, compared salary distributions and interpreted the charts in a group report. The report credits Istiaque Ahmed Rohit with charts and visual comparisons of salary ranges and job titles.</p>
      <p>The sample median was $146,100. The middle half of observations fell between $105,800 and $198,000. Group averages describe the sampled records and do not establish why pay differs or what future workers will earn.</p>
      <p>The exact CSV and its redistribution license remain unverified. The charts reproduce saved notebook outputs. An independent rerun is pending.</p></section>
    <section><h2>Evidence and resources</h2><ul>{resources.map(([label,url])=><li key={url}><a className="text-link" href={url}>{label} ↗</a></li>)}</ul></section>
  </article>;
}
