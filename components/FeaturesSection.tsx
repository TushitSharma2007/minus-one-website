"use client";
const features = [
  {
    color: "#00d4ff",
    svg: <svg viewBox="0 0 80 80" fill="none" width="80" height="80"><circle cx="40" cy="40" r="35" stroke="#00d4ff" strokeWidth="1.5"/><path d="M16 42c0-10 6-17 14-17h20c8 0 14 7 14 17v4c0 10-6 13-14 13H30c-8 0-14-3-14-13v-4z" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><line x1="26" y1="39" x2="26" y2="46" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"/><line x1="22.5" y1="42.5" x2="29.5" y2="42.5" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"/><circle cx="53" cy="39" r="2" fill="#00d4ff"/><circle cx="58" cy="43" r="2" fill="#00d4ff"/><circle cx="48" cy="43" r="2" fill="#00d4ff"/><circle cx="53" cy="47" r="2" fill="#00d4ff"/><rect x="35" y="36" width="6" height="9" rx="2" stroke="#00d4ff" strokeWidth="1.2" fill="none"/></svg>,
    title: "PREMIUM SETUP",
    desc: "Latest PS5, PS4 consoles with 4K TVs and premium accessories for the ultimate experience.",
  },
  {
    color: "#ff2d78",
    svg: <svg viewBox="0 0 80 80" fill="none" width="80" height="80"><circle cx="40" cy="40" r="35" stroke="#ff2d78" strokeWidth="1.5"/><circle cx="33" cy="36" r="5" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><circle cx="40" cy="28" r="5" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><circle cx="47" cy="36" r="5" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><circle cx="36" cy="44" r="5" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><circle cx="44" cy="44" r="5" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><line x1="20" y1="54" x2="60" y2="54" stroke="#ff2d78" strokeWidth="1.5" strokeLinecap="round"/><line x1="40" y1="50" x2="40" y2="54" stroke="#ff2d78" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    title: "PRO TABLES",
    desc: "3 Professional 8 Ball Pool tables and 1 Snooker table with tournament quality.",
  },
  {
    color: "#00d4ff",
    svg: <svg viewBox="0 0 80 80" fill="none" width="80" height="80"><circle cx="40" cy="40" r="35" stroke="#00d4ff" strokeWidth="1.5"/><path d="M26 42h28v12c0 3-2 5-5 5H31c-3 0-5-2-5-5V42z" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><path d="M54 43h5c2.5 0 5 2 5 5s-2.5 5-5 5h-5" stroke="#00d4ff" strokeWidth="1.5" fill="none"/><line x1="23" y1="58" x2="57" y2="58" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/><path d="M35 40c0 0 0-5 3-5s3-3 3-5" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M42 39c0 0 0-3 2-4" stroke="#00d4ff" strokeWidth="1.2" strokeLinecap="round" fill="none"/></svg>,
    title: "CAFÉ & LOUNGE",
    desc: "Great ambience, delicious snacks and beverages to keep you energized.",
  },
  {
    color: "#ff2d78",
    svg: <svg viewBox="0 0 80 80" fill="none" width="80" height="80"><circle cx="40" cy="40" r="35" stroke="#ff2d78" strokeWidth="1.5"/><circle cx="40" cy="28" r="8" stroke="#ff2d78" strokeWidth="1.5" fill="none"/><path d="M24 56c0-8.8 7.2-14 16-14s16 5.2 16 14" stroke="#ff2d78" strokeWidth="1.5" strokeLinecap="round" fill="none"/><circle cx="22" cy="30" r="6" stroke="#ff2d78" strokeWidth="1.2" fill="none"/><path d="M14 54c0-6 4-10 8-10" stroke="#ff2d78" strokeWidth="1.2" strokeLinecap="round" fill="none"/><circle cx="58" cy="30" r="6" stroke="#ff2d78" strokeWidth="1.2" fill="none"/><path d="M66 54c0-6-4-10-8-10" stroke="#ff2d78" strokeWidth="1.2" strokeLinecap="round" fill="none"/></svg>,
    title: "PRIVATE GAMING",
    desc: "Private room with PS5 for an exclusive and immersive gaming session.",
  },
];

export default function FeaturesSection() {
  return (
    <>
      <style>{`
        .feat-section{background:#080818;padding:80px 60px;border-top:1px solid rgba(255,255,255,.04)}
        .feat-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px;text-align:center}
        .feat-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(22px,4vw,36px);color:#fff;letter-spacing:.06em;text-align:center;margin-bottom:52px}
        .feat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;max-width:1280px;margin:0 auto}
        .feat-card{background:#0d0d24;border:1px solid rgba(255,255,255,.07);border-radius:12px;padding:42px 28px 38px;text-align:center;transition:border-color .3s}
        .feat-icon{margin:0 auto 26px;display:flex;justify-content:center}
        .feat-card-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:#fff;margin-bottom:14px}
        .feat-card-desc{font-family:'Rajdhani',sans-serif;font-size:14px;color:#666;line-height:1.7;font-weight:400}
        @media(max-width:900px){.feat-grid{grid-template-columns:repeat(2,1fr)}.feat-section{padding:60px 24px}}
        @media(max-width:500px){.feat-grid{grid-template-columns:1fr}}
      `}</style>
      <section id="gaming" className="feat-section">
        <div className="feat-eyebrow">WHY CHOOSE MINUS ONE</div>
        <h2 className="feat-title">MORE THAN JUST GAMING</h2>
        <div className="feat-grid">
          {features.map(f => (
            <div key={f.title} className="feat-card"
              onMouseEnter={e => (e.currentTarget.style.borderColor = f.color + "44")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,.07)")}
            >
              <div className="feat-icon" style={{filter:`drop-shadow(0 0 12px ${f.color}66)`}}>{f.svg}</div>
              <div className="feat-card-title">{f.title}</div>
              <p className="feat-card-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
