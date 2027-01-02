import {useEffect,useState} from 'react';
import {Search,BookOpen,Instagram,Megaphone,MonitorSmartphone,Star,Menu,X,Copy,Check,Plus} from 'lucide-react';
import {content,EMAIL} from './content.js';
import Scene,{Phase} from './Scene.jsx';

const ids=['services','process','work','faq','contact'];
const icons=[Search,BookOpen,Instagram,Megaphone,MonitorSmartphone,Star];
const Brand=()=><a className="brand" href="#top"><span className="brand-moon" aria-hidden="true"/><span><b>Luna</b><small>by Split City Guide</small></span></a>;

export default function App({lang='hr'}){
  const t=content[lang];
  const [open,setOpen]=useState(false),[status,setStatus]=useState('');
  const mail=`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`;
  useEffect(()=>{const esc=e=>e.key==='Escape'&&setOpen(false);addEventListener('keydown',esc);return()=>removeEventListener('keydown',esc)},[]);
  const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);setStatus(t.copied)}catch{setStatus(t.copyFail)}};
  const other=lang==='hr'?'en/':'../';
  return <div id="top">
    <a className="skip" href="#main">{t.skip}</a>
    <header className="header">
      <Brand/>
      <nav id="nav" className={open?'nav open':'nav'}>{t.nav.map((n,i)=><a key={ids[i]} href={'#'+ids[i]} onClick={()=>setOpen(false)}>{n}</a>)}</nav>
      <div className="head-actions">
        <div className="lang" role="group" aria-label={t.langLabel}>
          {['hr','en'].map(l=>l===lang?<span key={l} aria-current="true">{l.toUpperCase()}</span>:<a key={l} href={other} lang={l} hrefLang={l}>{l.toUpperCase()}</a>)}
        </div>
        <a className="button small" href={mail}>{t.cta}</a>
        <button className="menu" onClick={()=>setOpen(!open)} aria-label={t.menu} aria-expanded={open} aria-controls="nav">{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <main id="main">
      <section className="hero">
        <div className="hero-copy">
          <h1>{t.hero}</h1>
          <p>{t.intro}</p>
          <div className="actions"><a className="button" href={mail}>{t.cta}</a><a className="button ghost" href="#services">{t.explore}</a></div>
          <p className="note">{t.note}</p>
        </div>
        <Scene/>
      </section>

      <section className="why wrap">
        <div><h2>{t.whyTitle}</h2><p className="lead">{t.whyText}</p></div>
        <ul>{t.whyPoints.map(([h,p])=><li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ul>
      </section>

      <section id="services" className="services"><div className="wrap">
        <header className="heading"><h2>{t.serviceTitle}</h2><p className="lead">{t.serviceText}</p></header>
        <div className="service-list">{t.services.map(([name,desc,items],i)=>{const Icon=icons[i];return <article key={name}>
          <span className="icon"><Icon size={24} aria-hidden="true"/></span>
          <div><h3>{name}</h3><p>{desc}</p><ul>{items.map(x=><li key={x}>{x}</li>)}</ul></div>
        </article>})}</div>
      </div></section>

      <section id="process" className="process"><div className="wrap">
        <header className="heading"><h2>{t.processTitle}</h2><p className="lead">{t.processText}</p></header>
        <ol className="steps">{t.steps.map(([h,p],i)=><li key={h}><Phase step={i}/><h3>{h}</h3><p>{p}</p></li>)}</ol>
      </div></section>

      <section className="audience wrap">
        <div><h2>{t.audienceTitle}</h2><p className="lead">{t.audienceText}</p></div>
        <ul>{t.audiences.map(a=><li key={a}>{a}</li>)}</ul>
      </section>

      <section id="work" className="work"><div className="wrap">
        <header className="heading"><h2>{t.workTitle}</h2><p className="lead">{t.workText}</p></header>
        <div className="plans">{t.plans.map(([n,h,p,sub])=><article key={n}>
          <h3>{h}</h3><p>{p}</p><p className="for">{sub}</p>
          <a className="button line" href={mail} aria-label={`${t.contactCta}: ${h}`}>{t.contactCta}</a>
        </article>)}</div>
      </div></section>

      <section id="faq" className="faq wrap">
        <div><h2>{t.faqTitle}</h2><p className="lead">{t.faqText}</p></div>
        <div>{t.faqs.map(([q,a],i)=><details key={q} open={i===0}><summary>{q}<Plus size={20} aria-hidden="true"/></summary><p>{a}</p></details>)}</div>
      </section>

      <section id="contact" className="contact"><div className="wrap">
        <h2>{t.contactTitle}</h2>
        <p className="lead">{t.contactText}</p>
        <div className="actions"><a className="button" href={mail}>{t.contactCta}</a>
          <button className="button ghost" onClick={copy}>{status===t.copied?<Check size={18}/>:<Copy size={18}/>}{t.copy}</button></div>
        <p className="status" role="status">{status}</p>
        <p className="note">{t.contactNote}</p>
        <dl><div><dt>{t.emailLabel}</dt><dd><a href={mail}>{EMAIL}</a></dd></div><div><dt>{t.whereLabel}</dt><dd>{t.where}</dd></div></dl>
      </div></section>
    </main>
    <footer className="wrap">
      <Brand/><p>{t.footer}</p>
      <a href="https://splitcityguide.net/" target="_blank" rel="noreferrer">Split City Guide</a>
      <small suppressHydrationWarning>© {new Date().getFullYear()} Luna. {t.rights}</small>
    </footer>
  </div>;
}
