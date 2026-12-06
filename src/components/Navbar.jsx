import React from "react";
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [ ['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact'] ];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="navbar">
    <a className="brand" href="#home">M<span>.</span></a>
    <nav className="desktop-nav">{links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
    <a className="nav-cta" href="#contact">LET'S TALK <span>↗</span></a>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{links.map(([label,href]) => <a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</motion.nav>}</AnimatePresence>
  </header>;
}
