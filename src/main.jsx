import React,{useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {me,skills,projects,internships,certs} from './data.js'
import {FaGithub,FaLinkedin,FaEnvelope} from 'react-icons/fa'
import './styles.css'
// src/assets/certificates la podra images thaana gallery la varum; file name = title
const gallery=Object.entries(import.meta.glob('./assets/certificates/*.{jpg,jpeg,png,webp}',{eager:true,import:'default'})).map(([p,src])=>({src,title:p.split('/').pop().replace(/\.\w+$/,'')}))
const nav=['Home','About','Skills','Projects','Internship','Certifications','Achievements','Resume','Contact']
const Ext=({href,children})=><a className="btn alt" href={href} target="_blank" rel="noreferrer">{children}</a>
const Sec=({id,title,children})=><section id={id}><h2>{title}</h2>{children}</section>
function Contact(){
 const [status,setStatus]=useState('')
 async function send(e){
  e.preventDefault();const f=e.target
  if([...new FormData(f).values()].some(v=>!v.trim()))return setStatus('Please fill in every field.')
  setStatus('Sending…')
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()})
   if(!r.ok)throw 0;f.reset();setStatus('Message sent. Thank you!')}
  catch{setStatus('Message not sent. Please try again or email me.')}
 }
 return <form className="card" onSubmit={send}>
  <input type="hidden" name="form-name" value="contact"/>
  <label>Full Name<input name="name" required/></label><label>Email<input name="email" type="email" required/></label>
  <label>Subject<input name="subject" required/></label><label>Message<textarea name="message" rows="4" required/></label>
  <button className="btn" disabled={status==='Sending…'}>{status==='Sending…'?'Sending…':'Send Message'}</button><p role="status">{status}</p></form>
}
const Links=()=><p className="row"><a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={24}/></a><a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={24}/></a><a href={'mailto:'+me.email} aria-label="Email"><FaEnvelope size={24}/></a></p>
function App(){
 const [open,setOpen]=useState(false)
 const [active,setActive]=useState('home'),[cert,setCert]=useState(null)
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-40% 0px -55%'});document.querySelectorAll('header[id],section').forEach(x=>o.observe(x));return()=>o.disconnect()},[])
 useEffect(()=>{const k=e=>e.key==='Escape'&&setCert(null);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
 return <>
 <nav><b>{me.name}</b><button onClick={()=>setOpen(!open)} aria-expanded={open}>☰ Menu</button>
  <div className={open?'open':''}>{nav.map(n=><a key={n} className={active===n.toLowerCase()?'on':''} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)}>{n}</a>)}</div></nav>
 <main>
  <header id="home"><div><h1>Hi, I'm {me.name}</h1><h3>{me.role}</h3><p>{me.intro}</p>
   <p className="row"><a className="btn" href="#projects">View My Projects</a><a className="btn alt" href="#contact">Contact Me</a></p><Links/><a href="/resume.pdf" download>Download Resume</a></div>
   <img src="/photo.jpg" alt={me.name}/></header>
  <Sec id="about" title="About Me">{me.about.map(p=><p key={p}>{p}</p>)}
   <div className="grid">{[['Education','B.Tech AI & DS'],['College','Prathyusha Engineering College'],['CGPA',me.cgpa],['Graduation',me.grad]].map(([k,v])=><div className="card" key={k}><p>{k}</p><h3>{v}</h3></div>)}</div>
   <div className="line"><div className="card"><h3>B.Tech, Artificial Intelligence and Data Science</h3><p>Prathyusha Engineering College. {me.year}, graduating {me.grad}.</p></div></div></Sec>
  <Sec id="skills" title="Skills"><div className="grid">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3>{v.map(s=><span key={s}>{s}</span>)}</div>)}</div></Sec>
  <Sec id="projects" title="Projects"><div className="grid">{projects.map(p=><article className="card" key={p.title}><h3>{p.title}</h3><p>{p.text}</p>{p.tags.map(t=><span key={t}>{t}</span>)}<p className="row">{p.github&&<Ext href={p.github}>GitHub</Ext>}{p.live&&<Ext href={p.live}>Live Demo</Ext>}</p></article>)}</div></Sec>
  <Sec id="internship" title="Internship Experience"><div className="line">{internships.map(([t,d,x])=><div className="card" key={t}><h3>{t}</h3><p>{d}. {x}</p></div>)}</div></Sec>
  <Sec id="certifications" title="Certifications & Achievements">{gallery.length>0&&<div className="grid">{gallery.map(c=><div className="card" key={c.src}><img className="thumb" src={c.src} alt={c.title} loading="lazy"/><h3>{c.title}</h3><button className="btn" onClick={()=>setCert(c)}>View Certificate</button></div>)}</div>}<div className="grid">{Object.entries(certs).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><ul>{v.map(c=><li key={c}>{c}</li>)}</ul></div>)}</div></Sec>
  <Sec id="achievements" title="Achievements & Activities"><div className="grid"><div className="card"><h3>TECHATHON 2K26</h3><p>National-level hackathon participant. Participated in a 24-hour hackathon organized by the Department of AI and Data Science, Prathyusha Engineering College (4–5 March 2026).</p></div><div className="card"><h3>Technical Symposium</h3><p>Prize winner at a college-level technical symposium.</p></div></div></Sec>
  <Sec id="resume" title="My Resume"><p>Explore my educational background, technical skills, internship experience, certifications, and projects through my resume.</p><p className="row"><Ext href="/resume.pdf">View Resume</Ext><a className="btn" href="/resume.pdf" download="Muthulakshmi_V_Resume.pdf">Download Resume</a></p></Sec>
  <Sec id="contact" title="Let's Connect"><p>I'm always interested in learning new technologies, collaborating on projects, and exploring opportunities in Data Analytics and Artificial Intelligence. Feel free to connect with me.</p><div className="card"><p>Email: <a href={"mailto:"+me.email}>{me.email}</a><br/>Phone: <a href={"tel:"+me.phone.replace(/ /g,"")}>{me.phone}</a><br/>Location: {me.location}</p><Links/></div><Contact/></Sec>
 </main>
 <footer><p>Designed and Developed by {me.name}, {new Date().getFullYear()}</p><Links/></footer>
 {cert&&<div className="modal" role="dialog" aria-modal="true" onClick={()=>setCert(null)}><img src={cert.src} alt={cert.title}/><button className="btn" autoFocus>Close</button></div>}</>
}
createRoot(document.getElementById('root')).render(<App/>)
