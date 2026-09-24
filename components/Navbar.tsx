"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "HOME", href: "#home" },
  { label: "GAMING", href: "#gaming" },
  { label: "PRICING", href: "#pricing" },
  { label: "BOOKING", href: "#booking" },
  { label: "GALLERY", href: "#gallery" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        .nav-wrap{position:fixed;top:0;left:0;right:0;z-index:999;transition:all .3s;padding:0 32px;display:flex;align-items:center;justify-content:space-between;height:64px}
        .nav-scrolled{background:rgba(8,8,24,.97);backdrop-filter:blur(16px);border-bottom:1px solid rgba(255,255,255,.06)}
        .nav-transparent{background:rgba(8,8,24,.5);backdrop-filter:blur(8px)}
        .nav-logo-main{font-family:'Orbitron',sans-serif;font-weight:900;font-size:17px;color:#fff;letter-spacing:.12em;line-height:1.1}
        .nav-logo-sub{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:9px;letter-spacing:.28em;color:#00d4ff;text-transform:uppercase}
        .nav-links{display:flex;gap:36px;align-items:center}
        .nav-link{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:12px;letter-spacing:.14em;color:#777;transition:color .2s;cursor:pointer}
        .nav-link:hover{color:#00d4ff}
        .nav-btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#00d4ff;border:1px solid #00d4ff;padding:9px 24px;border-radius:4px;background:transparent;transition:all .2s;cursor:pointer}
        .nav-btn:hover{background:rgba(0,212,255,.1);box-shadow:0 0 18px rgba(0,212,255,.3)}
        @media(max-width:900px){.nav-links,.nav-btn{display:none!important}}
      `}</style>
      <nav className={`nav-wrap ${scrolled ? "nav-scrolled" : "nav-transparent"}`}>
        <a href="#home" style={{ textDecoration: "none" }}>
          <div className="nav-logo-main">MINUS ONE</div>
          <div className="nav-logo-sub">Gaming Zone & Café</div>
        </a>
        <div className="nav-links">
          {links.map(l => <a key={l.href} href={l.href} className="nav-link">{l.label}</a>)}
        </div>
        <a href="#booking" className="nav-btn">BOOK NOW</a>
      </nav>
    </>
  );
}
