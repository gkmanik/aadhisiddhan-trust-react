import React from "react";
import { Link } from "react-router-dom";
import { Heart, HandHeart, GraduationCap, Utensils, Sprout, ArrowRight, ShieldCheck } from "lucide-react";

const highlights = [
  {icon:<HandHeart/>, title:"Care with compassion", color:"wine", text:"A caring hand can make a meaningful difference."},
  {icon:<Heart/>, title:"Your support matters", color:"stone", text:"Every act of kindness helps build hope."},
  {icon:<GraduationCap/>, title:"Learning for all", color:"orange", text:"Encouraging children to learn and grow."},
  {icon:<Sprout/>, title:"A hopeful future", color:"gold", text:"Nurturing stronger and kinder communities."}
];
const causes = [
  {img:import.meta.env.BASE_URL + "images/gallery/service2.jpg", title:"Education & Learning", text:"Creating opportunities for children to discover their potential."},
  {img:import.meta.env.BASE_URL + "images/gallery/service.jpg", title:"Food & Nutrition", text:"Supporting wellbeing through nourishment and thoughtful care."},
  {img:import.meta.env.BASE_URL + "images/gallery/service3.jpg", title:"Care & Protection", text:"Working towards a safe, supportive environment for every child."}
];
export default function Home() {
 return <>
  <section className="hero"><div className="hero-overlay"></div><div className="container hero-content">
    <p className="eyebrow light">{"A LITTLE KINDNESS GOES A LONG WAY"}</p>
    <h1>{"Be the reason"}<br/><em>{"hope"}</em> {"grows."}</h1>
    <p className="hero-copy">{"Together, let's create brighter possibilities through care, education and compassion."}</p>
    <div className="hero-actions"><Link className="btn btn-red" to="/contact">{"Support Our Mission"} <ArrowRight size={17}/></Link><Link className="text-link light-link" to="/about">{"Discover our story"} <ArrowRight size={16}/></Link></div>
  </div><div className="hero-caption"><span>01</span><span className="caption-line"></span><span>{"CARE • EDUCATION • COMMUNITY"}</span></div></section>
  <section className="highlight-strip"><div className="container highlight-grid">{highlights.map((h,i)=><div className={`highlight-card ${h.color}`} key={h.title}><div className="highlight-icon">{h.icon}</div><h3>{h.title}</h3><p>{h.text}</p></div>)}</div></section>
  <section className="section about-preview"><div className="container two-col">
    <div className="image-collage"><img className="main-photo" src={`${import.meta.env.BASE_URL}images/gallery/service.jpg`} alt="Volunteers serving food to the community"/><div className="photo-stamp"><Heart/><span>{"Small acts."}<br/>{"Big hope."}</span></div><span className="collage-accent"></span></div>
    <div className="section-copy"><p className="eyebrow">{"CHARITY ACT TODAY"}</p><h2>{"Small acts of kindness."}<br/><span>{"Bigger impact."}</span></h2><p>{"Every child deserves to feel safe, valued and full of possibility. Aadhisiddhan Annaprasatha Trust works with a commitment to care, education and community support."}</p><p>{"We believe positive change begins when people come together with compassion and purpose."}</p><div className="values-row"><div><strong>{"Care"}</strong><small>{"Support with dignity"}</small></div><div><strong>{"Hope"}</strong><small>{"Possibilities for tomorrow"}</small></div></div><Link className="btn btn-dark" to="/about">{"Know Our Story"} <ArrowRight size={16}/></Link></div>
  </div></section>
  <section className="section causes-section"><div className="container"><div className="section-heading centered"><p className="eyebrow">{"HOW WE MAKE A DIFFERENCE"}</p><h2>{"Our areas of care"}</h2><p>{"Thoughtful support can help create a stronger foundation for every child."}</p></div><div className="cause-grid">{causes.map((c,i)=><article className="cause-card" key={c.title}><div className="cause-image"><img src={c.img} alt={c.title}/><span>0{i+1}</span></div><div className="cause-content"><h3>{c.title}</h3><p>{c.text}</p><Link to="/about" className="arrow-link">{"Learn more"} <ArrowRight size={15}/></Link></div></article>)}</div></div></section>
  <section className="mission-band"><div className="container mission-inner"><div><p className="eyebrow light">{"BE PART OF THE CHANGE"}</p><h2>{"When we care together,"}<br/>{"the future looks brighter."}</h2></div><Link to="/contact" className="btn btn-white">{"Get in touch"} <ArrowRight size={16}/></Link></div></section>
 </>;
}