import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Heart, Phone, Mail } from "lucide-react";
import GoogleTranslate from "./GoogleTranslate";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <>
    <div className="topbar"><div className="container topbar-inner">
      <span><Phone size={13}/> +91 99621 66603</span>
      <span><Mail size={13}/> aadhisiddhanannaprasathatrust@gmail.com</span>
      <GoogleTranslate />
    </div></div>
    <header className="site-header"><nav className="container nav-wrap">
      <Link to="/" className="brand" onClick={close}>
        <img className="brand-logo" src={`${import.meta.env.BASE_URL}images/header_logo.png`} alt="" />
      </Link>
      <button className="menu-toggle" aria-label={"Toggle navigation"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <div className={`nav-links ${open ? "show" : ""}`}>
        <NavLink to="/" end onClick={close}>{"Home"}</NavLink>
        <NavLink to="/about" onClick={close}>{"About Us"}</NavLink>
        <NavLink to="/gallery" onClick={close}>{"Gallery"}</NavLink>
        <NavLink to="/contact" onClick={close}>{"Contact Us"}</NavLink>
        <Link to="/contact" className="btn btn-red nav-cta" onClick={close}>{"Get Involved"} <Heart size={15}/></Link>
      </div>
    </nav></header>
  </>;
}
