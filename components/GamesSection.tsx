"use client";
import { useState } from "react";
import { PS5_GAMES, PS4_GAMES, PRIVATE_GAMES, GameItem } from "@/lib/constants";

type Tab = "ps5"|"ps4"|"private";
const TABS: {id:Tab;label:string;games:GameItem[]}[] = [
  {id:"ps5",label:"PS5 Games",games:PS5_GAMES},
  {id:"ps4",label:"PS4 Games",games:PS4_GAMES},
  {id:"private",label:"Private Room",games:PRIVATE_GAMES},
];
const genreColor: Record<string,string> = {
  Sports:"#00ff88",Action:"#ff4444",Racing:"#ffcc00",Fighting:"#ff8800",
  FPS:"#00d4ff","Open World":"#00d4ff",RPG:"#9b59b6",Horror:"#ff2d78",
  Platformer:"#ff2d78",Adventure:"#00d4ff","Co-op":"#00d4ff",
};

export default function GamesSection() {
  const [active, setActive] = useState<Tab>("ps5");
  const tab = TABS.find(t=>t.id===active)!;
  return (
    <>
      <style>{`
        .games-section{background:#080818;padding:80px 60px;border-top:1px solid rgba(255,255,255,.05)}
        .games-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px;text-align:center}
        .games-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(20px,3.5vw,34px);color:#fff;text-align:center;margin-bottom:12px}
        .games-sub{font-family:'Rajdhani',sans-serif;font-size:13px;color:#555;text-align:center;margin-bottom:36px}
        .games-tabs{display:flex;gap:12px;justify-content:center;margin-bottom:32px;flex-wrap:wrap}
        .games-tab{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.12em;text-transform:uppercase;padding:10px 24px;border-radius:5px;border:1px solid;cursor:pointer;transition:all .2s}
        .games-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;max-width:1280px;margin:0 auto}
        .game-card{background:#0d0d24;border:1px solid rgba(255,255,255,.07);border-radius:8px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:8px;transition:border-color .2s}
        .game-card:hover{border-color:rgba(255,255,255,.18)}
        .game-name{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:13px;color:#ccc}
        .game-genre{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:9px;letter-spacing:.1em;text-transform:uppercase;padding:3px 7px;border-radius:3px;border:1px solid;flex-shrink:0}
        @media(max-width:900px){.games-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:600px){.games-grid{grid-template-columns:1fr}.games-section{padding:60px 24px}}
      `}</style>
      <section id="games" className="games-section">
        <div className="games-eyebrow">LIBRARY</div>
        <h2 className="games-title">GAMES AVAILABLE</h2>
        <p className="games-sub">All titles included in your session — no extra charge</p>
        <div className="games-tabs">
          {TABS.map(t=>(
            <button key={t.id} className="games-tab" onClick={()=>setActive(t.id)}
              style={{background:active===t.id?"#00d4ff":"transparent",color:active===t.id?"#000":"#777",borderColor:active===t.id?"#00d4ff":"#222"}}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="games-grid">
          {tab.games.map(g=>{
            const gc=genreColor[g.genre||""]||"#555";
            return (
              <div key={g.title} className="game-card">
                <span className="game-name">{g.title}</span>
                {g.genre && <span className="game-genre" style={{color:gc,borderColor:gc+"44"}}>{g.genre}</span>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
