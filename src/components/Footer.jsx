import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div className="footer-about"><Link to="/" className="brand footer-brand"><img className="brand-logo" src={`${import.meta.env.BASE_URL}images/logo.png`} alt="" /></Link>
      <p>{"Working together to create a kinder, safer and more hopeful future for children and communities."}</p>
    </div>
    <div><h4>{"Explore"}</h4><Link to="/">{"Home"}</Link><Link to="/about">{"About Us"}</Link><Link to="/gallery">{"Gallery"}</Link><Link to="/contact">{"Contact Us"}</Link></div>
    <div className="footer-contact"><h4>{"Get in touch"}</h4><p><MapPin size={16}/> {"3/389, Vasantha Nagar, Gandhipuram, Sendamangalam, Namakkal District, Tamil Nadu."}</p><p><Phone size={16}/> +91 99621 66603</p><p><Mail size={16}/> aadhisiddhanannaprasathatrust@gmail.com</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {"Aadhisiddhan Annaprasatha Trust."}</span><span>{"Developed by "}<strong><a href="https://www.instagram.com/konzentechnologies/" target="_blank" rel="noopener noreferrer">{"Konzen Technologies"}</a></strong></span><a href="#top">{"Back to top"} <ArrowUpRight size={14}/></a></div></footer>;
}
