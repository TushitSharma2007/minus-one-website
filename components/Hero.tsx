"use client";

const ControllerSVG = () => (
  <svg viewBox="0 0 500 420" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",maxWidth:520,height:"auto"}}>
    <defs>
      <filter id="gc" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="gp" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <radialGradient id="bg1" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="rgba(0,212,255,0.1)"/>
        <stop offset="100%" stopColor="transparent"/>
      </radialGradient>
      <radialGradient id="bg2" cx="50%" cy="60%" r="50%">
        <stop offset="0%" stopColor="rgba(255,45,120,0.08)"/>
        <stop offset="100%" stopColor="transparent"/>
      </radialGradient>
    </defs>
    {/* Background glows */}
    <ellipse cx="250" cy="210" rx="200" ry="190" fill="url(#bg1)"/>
    <ellipse cx="260" cy="240" rx="180" ry="160" fill="url(#bg2)"/>
    {/* Outer ring cyan */}
    <circle cx="250" cy="200" r="185" stroke="#00d4ff" strokeWidth="1" opacity=".18" filter="url(#gc)"/>
    <circle cx="250" cy="200" r="165" stroke="#00d4ff" strokeWidth=".5" opacity=".08"/>
    {/* Bottom pink arc */}
    <path d="M 80 340 A 185 185 0 0 0 420 340" stroke="#ff2d78" strokeWidth="2" opacity=".45" fill="none" filter="url(#gp)"/>
    {/* Controller body */}
    <path d="M130 215 C118 192 112 165 130 145 C148 125 172 132 190 138 C200 142 207 138 207 138 L293 138 C293 138 300 142 310 138 C328 132 352 125 370 145 C388 165 382 192 370 215 L358 258 C352 282 334 300 306 304 C294 307 288 304 282 295 L269 279 C263 271 257 268 250 268 C243 268 237 271 231 279 L218 295 C212 304 206 307 194 304 C166 300 148 282 142 258 Z" stroke="#00d4ff" strokeWidth="2.5" fill="rgba(0,15,35,0.4)" filter="url(#gc)"/>
    {/* D-pad */}
    <line x1="174" y1="186" x2="174" y2="208" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" filter="url(#gc)"/>
    <line x1="163" y1="197" x2="185" y2="197" stroke="#00d4ff" strokeWidth="3" strokeLinecap="round" filter="url(#gc)"/>
    {/* Face buttons */}
    <circle cx="320" cy="185" r="5.5" fill="#ff2d78" opacity=".9" filter="url(#gp)"/>
    <circle cx="336" cy="197" r="5.5" fill="#00d4ff" opacity=".9" filter="url(#gc)"/>
    <circle cx="304" cy="197" r="5.5" fill="#ff2d78" opacity=".9" filter="url(#gp)"/>
    <circle cx="320" cy="209" r="5.5" fill="#00d4ff" opacity=".9" filter="url(#gc)"/>
    {/* Analog sticks */}
    <circle cx="210" cy="238" r="22" stroke="#00d4ff" strokeWidth="2" fill="rgba(0,212,255,.05)" filter="url(#gc)"/>
    <circle cx="210" cy="238" r="11" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,.08)"/>
    <circle cx="290" cy="238" r="22" stroke="#00d4ff" strokeWidth="2" fill="rgba(0,212,255,.05)" filter="url(#gc)"/>
    <circle cx="290" cy="238" r="11" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,.08)"/>
    {/* Center button */}
    <rect x="234" y="150" width="32" height="18" rx="5" stroke="#00d4ff" strokeWidth="1.5" fill="rgba(0,212,255,.08)" filter="url(#gc)"/>
    {/* Select/Start */}
    <rect x="215" y="168" width="18" height="10" rx="3" stroke="#444" strokeWidth="1" fill="none"/>
    <rect x="267" y="168" width="18" height="10" rx="3" stroke="#444" strokeWidth="1" fill="none"/>
    {/* Shoulder hints */}
    <path d="M150 148 L168 132" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round" opacity=".4" filter="url(#gc)"/>
    <path d="M350 148 L332 132" stroke="#ff2d78" strokeWidth="2" strokeLinecap="round" opacity=".4" filter="url(#gp)"/>
    {/* Grid floor */}
    <line x1="100" y1="360" x2="400" y2="360" stroke="#ff2d78" strokeWidth=".8" opacity=".2"/>
    <line x1="80" y1="375" x2="420" y2="375" stroke="#ff2d78" strokeWidth=".5" opacity=".12"/>
    {/* Floor grid lines converging */}
    {[150,180,210,250,290,320,350].map((x,i)=>(
      <line key={i} x1={x} y1={360} x2={250} y2={410} stroke="rgba(255,45,120,0.08)" strokeWidth=".5"/>
    ))}
    <ellipse cx="250" cy="385" rx="130" ry="10" fill="rgba(0,212,255,0.05)"/>
  </svg>
);

const stats = [
  { svg: <svg viewBox="0 0 28 28" fill="none" width="28" height="28"><circle cx="14" cy="14" r="11" stroke="#00d4ff" strokeWidth="1.5"/><circle cx="14" cy="14" r="6" stroke="#00d4ff" strokeWidth="1.5"/><circle cx="14" cy="14" r="2" fill="#00d4ff"/></svg>, num:"3", label:"POOL TABLES", color:"#00d4ff" },
  { svg: <svg viewBox="0 0 28 28" fill="none" width="28" height="28"><circle cx="14" cy="14" r="11" stroke="#ff2d78" strokeWidth="1.5"/><circle cx="14" cy="8" r="3" fill="#ff2d78" opacity=".6"/></svg>, num:"1", label:"SNOOKER TABLE", color:"#ff2d78" },
  { svg: <svg viewBox="0 0 28 28" fill="none" width="28" height="28"><path d="M4 16c0-5 3-9 8-9h4c5 0 8 4 8 9v2c0 5-3 6-8 6h-4c-5 0-8-1-8-6v-2z" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><line x1="10" y1="14" x2="10" y2="18" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/><line x1="8" y1="16" x2="12" y2="16" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/><circle cx="20" cy="15" r="1.5" fill="#00d4ff"/><circle cx="18" cy="17" r="1.5" fill="#00d4ff"/></svg>, num:"2", label:"PS5 CONSOLES", color:"#00d4ff" },
  { svg: <svg viewBox="0 0 28 28" fill="none" width="28" height="28"><path d="M4 16c0-5 3-9 8-9h4c5 0 8 4 8 9v2c0 5-3 6-8 6h-4c-5 0-8-1-8-6v-2z" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><line x1="10" y1="14" x2="10" y2="18" stroke="#ff2d78" strokeWidth="1.5" strokeLinecap="round"/><line x1="8" y1="16" x2="12" y2="16" stroke="#ff2d78" strokeWidth="1.5" strokeLinecap="round"/><circle cx="20" cy="15" r="1.5" fill="#ff2d78"/></svg>, num:"1", label:"PS4 CONSOLE", color:"#ff2d78" },
  { svg: <svg viewBox="0 0 28 28" fill="none" width="28" height="28"><rect x="4" y="4" width="14" height="20" rx="1" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><rect x="10" y="4" width="14" height="20" rx="1" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><circle cx="11" cy="14" r="2" stroke="#00d4ff" strokeWidth="1" fill="none"/></svg>, num:"1", label:"PRIVATE ROOM", color:"#00d4ff" },
];

export default function Hero() {
  return (
    <>
      <style>{`
        .hero{position:relative;min-height:100vh;background:#080818;display:flex;flex-direction:column;overflow:hidden;padding-top:64px}
        .hero-glow1{position:absolute;top:5%;right:22%;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(0,212,255,.12) 0%,transparent 70%);filter:blur(30px);pointer-events:none}
        .hero-glow2{position:absolute;bottom:15%;right:10%;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(255,45,120,.09) 0%,transparent 70%);filter:blur(30px);pointer-events:none}
        .hero-stars{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 8% 15%,rgba(255,255,255,.5) 0%,transparent 100%),radial-gradient(1px 1px at 25% 55%,rgba(255,255,255,.4) 0%,transparent 100%),radial-gradient(1px 1px at 45% 8%,rgba(255,255,255,.6) 0%,transparent 100%),radial-gradient(1px 1px at 65% 75%,rgba(255,255,255,.35) 0%,transparent 100%),radial-gradient(1px 1px at 80% 35%,rgba(255,255,255,.5) 0%,transparent 100%),radial-gradient(1px 1px at 92% 60%,rgba(255,255,255,.3) 0%,transparent 100%),radial-gradient(1.5px 1.5px at 15% 85%,rgba(255,255,255,.4) 0%,transparent 100%),radial-gradient(1px 1px at 55% 45%,rgba(255,255,255,.3) 0%,transparent 100%),radial-gradient(1px 1px at 35% 30%,rgba(255,255,255,.45) 0%,transparent 100%),radial-gradient(1px 1px at 72% 20%,rgba(255,255,255,.35) 0%,transparent 100%);pointer-events:none}
        .hero-inner{flex:1;max-width:1280px;margin:0 auto;width:100%;padding:50px 60px 110px;display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;position:relative;z-index:2}
        .hero-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:#aaa;margin-bottom:14px}
        .hero-title-minus{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(56px,9vw,100px);line-height:.92;color:#00d4ff;font-style:italic;text-shadow:0 0 50px rgba(0,212,255,.55),0 0 100px rgba(0,212,255,.2);display:block}
        .hero-title-one{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(56px,9vw,100px);line-height:.92;color:#ff2d78;font-style:italic;text-shadow:0 0 50px rgba(255,45,120,.55),0 0 100px rgba(255,45,120,.2);display:block;margin-bottom:18px}
        .hero-subtitle{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:clamp(15px,2vw,20px);letter-spacing:.18em;text-transform:uppercase;color:#ccc;margin-bottom:10px}
        .hero-tagline{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:clamp(14px,1.8vw,19px);letter-spacing:.1em;margin-bottom:36px}
        .hero-btns{display:flex;gap:16px;flex-wrap:wrap}
        .btn-book{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#00d4ff;border:1.5px solid #00d4ff;padding:14px 30px;border-radius:5px;background:transparent;transition:all .2s;display:inline-block}
        .btn-book:hover{background:rgba(0,212,255,.1);box-shadow:0 0 22px rgba(0,212,255,.35)}
        .btn-explore{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#ccc;border:1.5px solid #2a2a4a;padding:14px 30px;border-radius:5px;background:transparent;transition:all .2s;display:inline-block}
        .btn-explore:hover{border-color:#555;color:#fff}
        .hero-right{display:flex;align-items:center;justify-content:center}
        .hero-social{position:absolute;left:18px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px;z-index:10}
        .social-btn{width:40px;height:40px;border:1px solid #1e1e38;border-radius:8px;background:rgba(255,255,255,.03);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s}
        .social-btn:hover{border-color:#00d4ff44;background:rgba(0,212,255,.06)}
        .stats-bar{border-top:1px solid rgba(255,255,255,.06);background:rgba(8,8,24,.9);backdrop-filter:blur(12px);position:relative;z-index:2}
        .stats-inner{max-width:1280px;margin:0 auto;padding:0 60px;display:grid;grid-template-columns:repeat(5,1fr)}
        .stat-item{display:flex;align-items:center;gap:14px;padding:18px 0;border-right:1px solid rgba(255,255,255,.06)}
        .stat-item:last-child{border-right:none}
        .stat-num{font-family:'Orbitron',sans-serif;font-weight:700;font-size:30px;line-height:1}
        .stat-label{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:10px;letter-spacing:.16em;color:#555;margin-top:3px}
        @media(max-width:900px){.hero-inner{grid-template-columns:1fr;padding:40px 24px 100px}.hero-right{display:none}.stats-inner{grid-template-columns:repeat(2,1fr);padding:0 24px}.stat-item{border-right:none;border-bottom:1px solid rgba(255,255,255,.06)}.hero-social{display:none}}
      `}</style>
      <section id="home" className="hero">
        <div className="hero-stars"/>
        <div className="hero-glow1"/>
        <div className="hero-glow2"/>

        {/* Social sidebar */}
        <div className="hero-social">
          {[
            <svg key="ig" viewBox="0 0 18 18" fill="none" width="16" height="16"><rect x="2" y="2" width="14" height="14" rx="4" stroke="#666" strokeWidth="1.3"/><circle cx="9" cy="9" r="3.5" stroke="#666" strokeWidth="1.3"/><circle cx="13" cy="5" r="1" fill="#666"/></svg>,
            <svg key="wa" viewBox="0 0 18 18" fill="none" width="16" height="16"><path d="M9 2a7 7 0 0 0-6.1 10.4L2 16l3.7-.9A7 7 0 1 0 9 2z" stroke="#666" strokeWidth="1.3" fill="none"/><path d="M7 6.5c.2.5 1 2 2.5 2.5l1-1c.5.3 1.2.7 1.5 1-.3.7-1 1.5-2 1.3C8.5 10 6.5 8 6.3 6.5" stroke="#666" strokeWidth="1" strokeLinecap="round"/></svg>,
            <svg key="gm" viewBox="0 0 18 18" fill="none" width="16" height="16"><rect x="2" y="5" width="14" height="10" rx="2" stroke="#666" strokeWidth="1.3"/><path d="M5 9h2M5 11h3" stroke="#666" strokeWidth="1.2" strokeLinecap="round"/><circle cx="13" cy="10" r="2" stroke="#666" strokeWidth="1.2"/></svg>,
          ].map((icon, i) => <div key={i} className="social-btn">{icon}</div>)}
        </div>

        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">WELCOME TO</div>
            <span className="hero-title-minus">MINUS</span>
            <span className="hero-title-one">ONE</span>
            <div className="hero-subtitle">GAMING ZONE & CAFÉ</div>
            <div className="hero-tagline">
              <span style={{color:"#00d4ff"}}>PLAY.</span>{" "}
              <span style={{color:"#fff"}}>COMPETE.</span>{" "}
              <span style={{color:"#ff2d78"}}>REPEAT.</span>
            </div>
            <div className="hero-btns">
              <a href="#booking" className="btn-book">BOOK YOUR STATION →</a>
              <a href="#games" className="btn-explore">EXPLORE GAMES →</a>
            </div>
          </div>
          <div className="hero-right">
            <ControllerSVG/>
          </div>
        </div>

        {/* Stats bar */}
        <div className="stats-bar">
          <div className="stats-inner">
            {stats.map((s,i) => (
              <div key={i} className="stat-item" style={{paddingLeft: i===0?0:24, paddingRight:24}}>
                <div style={{color:s.color,display:"flex",alignItems:"center"}}>{s.svg}</div>
                <div>
                  <div className="stat-num" style={{color:s.color,textShadow:`0 0 18px ${s.color}99`}}>{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
