"use client";
import { CAFE_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <>
      <style>{`
        .footer{background:#050510;border-top:1px solid rgba(255,255,255,.06);padding:60px 60px 30px}
        .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1.5fr;gap:48px;max-width:1280px;margin:0 auto;margin-bottom:48px}
        .footer-logo{font-family:'Orbitron',sans-serif;font-weight:900;font-size:18px;color:#fff;margin-bottom:4px}
        .footer-logo-sub{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:10px;letter-spacing:.25em;color:#00d4ff;margin-bottom:14px}
        .footer-desc{font-family:'Rajdhani',sans-serif;font-size:13px;color:#555;line-height:1.7;margin-bottom:20px}
        .footer-socials{display:flex;gap:10px}
        .footer-social{width:36px;height:36px;border:1px solid #1e1e38;border-radius:7px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s}
        .footer-social:hover{border-color:#00d4ff44;background:rgba(0,212,255,.06)}
        .footer-col-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin-bottom:18px}
        .footer-link{display:block;font-family:'Rajdhani',sans-serif;font-size:13px;color:#555;margin-bottom:10px;transition:color .2s;cursor:pointer}
        .footer-link:hover{color:#ccc}
        .footer-contact-item{font-family:'Rajdhani',sans-serif;font-size:13px;color:#555;margin-bottom:8px}
        .footer-cta-box{background:#0d0d24;border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:20px}
        .footer-cta-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#00d4ff;margin-bottom:8px}
        .footer-cta-desc{font-family:'Rajdhani',sans-serif;font-size:12px;color:#555;line-height:1.6;margin-bottom:14px}
        .footer-cta-btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#000;background:#00d4ff;border:none;padding:10px 24px;border-radius:4px;cursor:pointer;width:100%;transition:all .2s}
        .footer-cta-btn:hover{box-shadow:0 0 14px rgba(0,212,255,.4)}
        .footer-bottom{max-width:1280px;margin:0 auto;padding-top:24px;border-top:1px solid rgba(255,255,255,.05);display:flex;justify-content:space-between;align-items:center}
        .footer-copy{font-family:'Rajdhani',sans-serif;font-size:12px;color:#333}
        @media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr}.footer{padding:48px 24px 24px}}
        @media(max-width:500px){.footer-grid{grid-template-columns:1fr}}
      `}</style>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">MINUS ONE</div>
            <div className="footer-logo-sub">GAMING ZONE & CAFÉ</div>
            <p className="footer-desc">Your ultimate gaming destination with premium consoles, professional tables and the best ambience.</p>
            <div className="footer-socials">
              {[
                <svg key="ig" viewBox="0 0 18 18" fill="none" width="16" height="16"><rect x="2" y="2" width="14" height="14" rx="4" stroke="#666" strokeWidth="1.3"/><circle cx="9" cy="9" r="3.5" stroke="#666" strokeWidth="1.3"/><circle cx="13" cy="5" r="1" fill="#666"/></svg>,
                <svg key="wa" viewBox="0 0 18 18" fill="none" width="16" height="16"><path d="M9 2a7 7 0 0 0-6.1 10.4L2 16l3.7-.9A7 7 0 1 0 9 2z" stroke="#666" strokeWidth="1.3" fill="none"/></svg>,
                <svg key="gm" viewBox="0 0 18 18" fill="none" width="16" height="16"><rect x="2" y="5" width="14" height="10" rx="2" stroke="#666" strokeWidth="1.3"/><path d="M5 9h2M5 11h3" stroke="#666" strokeWidth="1.2" strokeLinecap="round"/></svg>,
              ].map((icon,i)=><div key={i} className="footer-social">{icon}</div>)}
            </div>
          </div>
          <div>
            <div className="footer-col-title" style={{color:"#00d4ff"}}>Quick Links</div>
            {["Home","Gaming","Pricing","Booking","Gallery","Contact"].map(l=>(
              <a key={l} href={`#${l.toLowerCase()}`} className="footer-link">{l}</a>
            ))}
          </div>
          <div>
            <div className="footer-col-title" style={{color:"#ff2d78"}}>Stations</div>
            {["PS5 Consoles","PS4 Console","Pool Tables","Snooker Table","Private Room"].map(s=>(
              <div key={s} className="footer-link">{s}</div>
            ))}
          </div>
          <div>
            <div className="footer-col-title" style={{color:"#00d4ff"}}>Contact</div>
            <div className="footer-contact-item">📞 {CAFE_INFO.phone}</div>
            <div className="footer-contact-item">📸 @minus.one.bhopal</div>
            <div className="footer-contact-item">📍 {CAFE_INFO.address}</div>
            <div className="footer-contact-item" style={{marginBottom:20}}>🕐 {CAFE_INFO.hours}</div>
            <div className="footer-cta-box">
              <div className="footer-cta-title">READY TO PLAY?</div>
              <p className="footer-cta-desc">Book your favorite station now and level up your game!</p>
              <a href="#booking"><button className="footer-cta-btn">BOOK NOW</button></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© {new Date().getFullYear()} Minus One Gaming Zone & Café. All rights reserved.</div>
          <div className="footer-copy">Designed with ❤️ for gamers</div>
        </div>
      </footer>
    </>
  );
}
