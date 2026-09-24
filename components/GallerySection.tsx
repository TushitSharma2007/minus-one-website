"use client";
// SVG illustration cards matching the reference design
const galleryItems = [
  { color: "#00d4ff", label: "Console Setup",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><rect x="10" y="20" width="60" height="42" rx="3" stroke="#00d4ff" strokeWidth="1.2"/><circle cx="18" cy="55" r="8" stroke="#ff2d78" strokeWidth="1" fill="none"/><rect x="80" y="10" width="32" height="28" rx="2" stroke="#00d4ff" strokeWidth="1"/><line x1="40" y1="62" x2="40" y2="72" stroke="#00d4ff" strokeWidth="1.2"/><rect x="20" y="72" width="40" height="5" rx="2" stroke="#00d4ff" strokeWidth="1"/></svg> },
  { color: "#00d4ff", label: "Pool Table",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><rect x="10" y="20" width="100" height="55" rx="4" stroke="#00d4ff" strokeWidth="1.2"/><rect x="18" y="28" width="84" height="39" rx="2" stroke="#00d4ff" strokeWidth=".8" opacity=".4"/><circle cx="30" cy="38" r="4" stroke="#00d4ff" strokeWidth="1"/><circle cx="60" cy="38" r="4" stroke="#00d4ff" strokeWidth="1"/><circle cx="90" cy="38" r="4" stroke="#00d4ff" strokeWidth="1"/><circle cx="45" cy="52" r="4" stroke="#00d4ff" strokeWidth="1"/><circle cx="75" cy="52" r="4" stroke="#00d4ff" strokeWidth="1"/></svg> },
  { color: "#ff2d78", label: "Gaming Station",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><rect x="30" y="10" width="60" height="40" rx="3" stroke="#ff2d78" strokeWidth="1.2"/><rect x="50" y="50" width="20" height="12" rx="1" stroke="#ff2d78" strokeWidth="1"/><rect x="15" y="62" width="90" height="18" rx="2" stroke="#ff2d78" strokeWidth="1.2"/><rect x="40" y="55" width="40" height="8" rx="1" stroke="#ff2d78" strokeWidth=".8"/></svg> },
  { color: "#00d4ff", label: "Snooker Table",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><rect x="8" y="18" width="104" height="58" rx="4" stroke="#00d4ff" strokeWidth="1.2"/><rect x="16" y="26" width="88" height="42" rx="2" stroke="#00d4ff" strokeWidth=".8" opacity=".4"/><circle cx="35" cy="47" r="5" stroke="#00d4ff" strokeWidth="1"/><circle cx="60" cy="35" r="5" stroke="#00d4ff" strokeWidth="1"/><circle cx="85" cy="55" r="5" stroke="#ff2d78" strokeWidth="1"/><line x1="60" y1="35" x2="85" y2="55" stroke="#00d4ff" strokeWidth=".8" opacity=".5"/></svg> },
  { color: "#ff2d78", label: "Private Room",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><rect x="10" y="10" width="100" height="65" rx="3" stroke="#ff2d78" strokeWidth="1.2"/><rect x="22" y="22" width="76" height="42" rx="2" stroke="#ff2d78" strokeWidth=".8" opacity=".4"/><rect x="30" y="65" width="60" height="10" rx="2" stroke="#ff2d78" strokeWidth="1"/><path d="M50 45 L70 45 L60 30 Z" stroke="#ff2d78" strokeWidth="1" fill="none"/><circle cx="60" cy="50" r="6" stroke="#ff2d78" strokeWidth="1" fill="none"/></svg> },
  { color: "#00d4ff", label: "Controllers",
    svg: <svg viewBox="0 0 120 90" fill="none" width="120" height="90"><path d="M15 45c0-10 5-16 12-16h26c7 0 12 6 12 16v4c0 10-5 13-12 13H27c-7 0-12-3-12-13v-4z" stroke="#00d4ff" strokeWidth="1.2" fill="none"/><line x1="26" y1="42" x2="26" y2="48" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/><line x1="23" y1="45" x2="29" y2="45" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/><circle cx="50" cy="42" r="1.5" fill="#00d4ff"/><circle cx="53" cy="45" r="1.5" fill="#00d4ff"/><circle cx="47" cy="45" r="1.5" fill="#00d4ff"/><path d="M55 45c0-10 5-16 12-16h26c7 0 12 6 12 16v4c0 10-5 13-12 13H67c-7 0-12-3-12-13v-4z" stroke="#ff2d78" strokeWidth="1.2" fill="none"/><circle cx="82" cy="42" r="1.5" fill="#ff2d78"/><circle cx="86" cy="45" r="1.5" fill="#ff2d78"/><circle cx="78" cy="45" r="1.5" fill="#ff2d78"/></svg> },
];

export default function GallerySection() {
  return (
    <>
      <style>{`
        .gallery-section{background:#07071a;padding:80px 60px;border-top:1px solid rgba(255,255,255,.05)}
        .gallery-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px;text-align:center}
        .gallery-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(20px,3.5vw,34px);color:#fff;text-align:center;margin-bottom:44px}
        .gallery-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;max-width:1280px;margin:0 auto 40px}
        .gallery-card{background:#0d0d24;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:24px 16px;display:flex;align-items:center;justify-content:center;transition:all .3s;cursor:pointer;min-height:120px}
        .gallery-card:hover{transform:translateY(-3px)}
        .gallery-btn-wrap{text-align:center}
        .gallery-btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#00d4ff;border:1.5px solid #00d4ff;padding:12px 40px;border-radius:5px;background:transparent;cursor:pointer;transition:all .2s;display:inline-block}
        .gallery-btn:hover{background:rgba(0,212,255,.1);box-shadow:0 0 18px rgba(0,212,255,.3)}
        @media(max-width:1024px){.gallery-grid{grid-template-columns:repeat(3,1fr)}}
        @media(max-width:600px){.gallery-grid{grid-template-columns:repeat(2,1fr)}.gallery-section{padding:60px 24px}}
      `}</style>
      <section id="gallery" className="gallery-section">
        <div className="gallery-eyebrow">GALLERY</div>
        <h2 className="gallery-title">MOMENTS AT MINUS ONE</h2>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div key={i} className="gallery-card"
              style={{borderColor:`rgba(255,255,255,.08)`}}
              onMouseEnter={e=>{(e.currentTarget.style.borderColor=item.color+"44");(e.currentTarget.style.boxShadow=`0 0 16px ${item.color}22`);}}
              onMouseLeave={e=>{(e.currentTarget.style.borderColor="rgba(255,255,255,.08)");(e.currentTarget.style.boxShadow="none");}}>
              <div style={{filter:`drop-shadow(0 0 8px ${item.color}66)`}}>{item.svg}</div>
            </div>
          ))}
        </div>
        <div className="gallery-btn-wrap">
          <button className="gallery-btn">VIEW FULL GALLERY</button>
        </div>
      </section>
    </>
  );
}
