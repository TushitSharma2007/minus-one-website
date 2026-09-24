"use client";
import { CAFE_INFO } from "@/lib/constants";

export default function ContactSection() {
  return (
    <>
      <style>{`
        .contact-section{background:#07071a;padding:80px 60px;border-top:1px solid rgba(255,255,255,.05)}
        .contact-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px;text-align:center}
        .contact-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(20px,3.5vw,34px);color:#fff;text-align:center;margin-bottom:52px}
        .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;max-width:1280px;margin:0 auto;align-items:start}
        .contact-item{display:flex;gap:16px;align-items:flex-start;margin-bottom:28px}
        .contact-icon{width:44px;height:44px;border-radius:8px;border:1px solid rgba(255,255,255,.1);background:rgba(0,212,255,.05);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:18px}
        .contact-label{font-family:'Rajdhani',sans-serif;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#555;margin-bottom:5px}
        .contact-value{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:14px;color:#ccc}
        .contact-link{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:14px;color:#ccc;transition:color .2s}
        .contact-link:hover{color:#00d4ff}
        .map-btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#000;background:#00d4ff;border:none;padding:12px 30px;border-radius:5px;cursor:pointer;transition:all .2s;display:inline-block;margin-top:8px}
        .map-btn:hover{box-shadow:0 0 18px rgba(0,212,255,.4)}
        .map-wrap{border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.08);height:280px}
        @media(max-width:768px){.contact-grid{grid-template-columns:1fr}.contact-section{padding:60px 24px}}
      `}</style>
      <section id="contact" className="contact-section">
        <div className="contact-eyebrow">LOCATION</div>
        <h2 className="contact-title">FIND MINUS ONE</h2>
        <div className="contact-grid">
          <div>
            {[
              {icon:"📍",label:"ADDRESS",val:CAFE_INFO.address,href:null},
              {icon:"📞",label:"PHONE",val:CAFE_INFO.phone,href:`tel:${CAFE_INFO.phone}`},
              {icon:"🕐",label:"HOURS",val:`${CAFE_INFO.daysOpen} · ${CAFE_INFO.hours}`,href:null},
              {icon:"📸",label:"INSTAGRAM",val:"@minus.one.bhopal",href:CAFE_INFO.instagram},
            ].map(item=>(
              <div key={item.label} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div className="contact-label">{item.label}</div>
                  {item.href
                    ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-link">{item.val}</a>
                    : <div className="contact-value">{item.val}</div>}
                </div>
              </div>
            ))}
            <a href="https://www.google.com/maps/search/Minus+One+Gaming+Zone+MP+Nagar+Bhopal" target="_blank" rel="noopener noreferrer" className="map-btn">OPEN IN MAPS →</a>
          </div>
          <div className="map-wrap">
            <iframe src="https://maps.google.com/maps?q=MP+Nagar+Zone+2+Bhopal&output=embed" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" className="grayscale opacity-70"/>
          </div>
        </div>
      </section>
    </>
  );
}
