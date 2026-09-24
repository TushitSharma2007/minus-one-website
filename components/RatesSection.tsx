"use client";
function RateIcon({ type, color }: { type: string; color: string }) {
  if (type==="ps5"||type==="ps4") return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <path d="M8 30c0-10 5-17 13-17h18c8 0 13 7 13 17v4c0 10-5 13-13 13H21c-8 0-13-3-13-13v-4z" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="18" y1="27" x2="18" y2="34" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="14.5" y1="30.5" x2="21.5" y2="30.5" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="42" cy="27" r="2.5" fill={color}/><circle cx="47" cy="31" r="2.5" fill={color}/>
      <circle cx="37" cy="31" r="2.5" fill={color}/><circle cx="42" cy="35" r="2.5" fill={color}/>
      <rect x="27" y="26" width="8" height="10" rx="2" stroke={color} strokeWidth="1.2" fill="none"/>
    </svg>
  );
  if (type==="pool") return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="22" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="25" cy="28" r="5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="35" cy="28" r="5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="30" cy="19" r="5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="30" cy="38" r="5" stroke={color} strokeWidth="1.2" fill="none"/>
    </svg>
  );
  if (type==="snooker") return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <circle cx="22" cy="26" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="30" cy="26" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="38" cy="26" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="26" cy="34" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="34" cy="34" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="30" cy="18" r="4.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="30" y1="40" x2="30" y2="48" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="18" y1="48" x2="42" y2="48" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <rect x="10" y="8" width="20" height="44" rx="2" stroke={color} strokeWidth="1.5" fill="none"/>
      <rect x="30" y="8" width="20" height="44" rx="2" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="24" cy="30" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="24" y1="33" x2="24" y2="39" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

const RATES = [
  { type:"ps5", title:"PS5 CONSOLE", rate:180, color:"#00d4ff" },
  { type:"ps4", title:"PS4 CONSOLE", rate:150, color:"#ff2d78" },
  { type:"pool", title:"POOL TABLE", rate:150, color:"#9b59b6" },
  { type:"snooker", title:"SNOOKER TABLE", rate:250, color:"#ff2d78" },
  { type:"private", title:"PRIVATE ROOM", rate:300, color:"#9b59b6" },
];

export default function RatesSection() {
  return (
    <>
      <style>{`
        .rates-section{background:#080818;padding:80px 60px;border-top:1px solid rgba(255,255,255,.05)}
        .rates-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px;text-align:center}
        .rates-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(20px,3.5vw,34px);color:#fff;text-align:center;margin-bottom:48px;letter-spacing:.05em}
        .rates-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;max-width:1280px;margin:0 auto}
        .rate-card{background:#0d0d24;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:28px 20px;text-align:center;transition:border-color .3s}
        .rate-card-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#aaa;margin-bottom:20px}
        .rate-icon{display:flex;justify-content:center;margin-bottom:20px}
        .rate-price{font-family:'Orbitron',sans-serif;font-weight:700;font-size:28px;color:#fff;margin-bottom:20px}
        .rate-price span{font-size:13px;font-weight:400;color:#555;font-family:'Rajdhani',sans-serif}
        .rate-btn{display:block;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:11px;letter-spacing:.12em;text-transform:uppercase;border-radius:4px;padding:10px;transition:all .2s}
        @media(max-width:900px){.rates-grid{grid-template-columns:repeat(2,1fr)}.rates-section{padding:60px 24px}}
      `}</style>
      <section id="pricing" className="rates-section">
        <div className="rates-eyebrow">PRICING</div>
        <h2 className="rates-title">AFFORDABLE FUN FOR EVERYONE</h2>
        <div className="rates-grid">
          {RATES.map(r => (
            <div key={r.title} className="rate-card"
              onMouseEnter={e=>(e.currentTarget.style.borderColor=r.color+"44")}
              onMouseLeave={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,.08)")}>
              <div className="rate-card-title">{r.title}</div>
              <div className="rate-icon" style={{filter:`drop-shadow(0 0 10px ${r.color}55)`}}>
                <RateIcon type={r.type} color={r.color}/>
              </div>
              <div className="rate-price">₹{r.rate}<span>/hr</span></div>
              <a href="#booking" className="rate-btn"
                style={{color:r.color,border:`1px solid ${r.color}`}}
                onMouseEnter={e=>(e.currentTarget as HTMLElement).style.background=r.color+"18"}
                onMouseLeave={e=>(e.currentTarget as HTMLElement).style.background="transparent"}>
                BOOK NOW
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
