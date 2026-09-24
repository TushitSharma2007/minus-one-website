"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { STATIONS, TIME_SLOTS, DURATIONS, Station } from "@/lib/constants";
import { getBookingsForDate, isSlotConflicting, createBooking, sendTelegramNotification, Booking } from "@/lib/bookings";

type Step = 1|2|3|4|5|6;
const todayStr = () => new Date().toISOString().split("T")[0];
const calcAmt = (s: Station, d: number) => s.type==="pool" ? Math.ceil(d*2)*s.ratePerHour : Math.ceil(d)*s.ratePerHour;
const STEP_LABELS = ["Station","Date","Time","Duration","Details"];

function stationColor(type: string) {
  return { ps5:"#00d4ff", ps4:"#ff2d78", pool:"#00d4ff", snooker:"#ff2d78", private:"#9b59b6" }[type] || "#00d4ff";
}

function StationIcon({ type, color, size=44 }: { type:string; color:string; size?:number }) {
  const s = size;
  if (type==="ps5"||type==="ps4") return (
    <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
      <path d="M6 22c0-7 4-12 10-12h12c6 0 10 5 10 12v3c0 7-4 10-10 10H16c-6 0-10-3-10-10v-3z" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="13" y1="20" x2="13" y2="26" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <line x1="10" y1="23" x2="16" y2="23" stroke={color} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="31" cy="20" r="2" fill={color}/><circle cx="35" cy="23" r="2" fill={color}/>
      <circle cx="27" cy="23" r="2" fill={color}/><circle cx="31" cy="26" r="2" fill={color}/>
      <rect x="19" y="19" width="6" height="8" rx="1.5" stroke={color} strokeWidth="1" fill="none"/>
    </svg>
  );
  if (type==="pool") return (
    <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="16" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="18" cy="20" r="3.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="26" cy="20" r="3.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="14" r="3.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="28" r="3.5" stroke={color} strokeWidth="1.2" fill="none"/>
    </svg>
  );
  if (type==="snooker") return (
    <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
      <circle cx="17" cy="20" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="23" cy="20" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="29" cy="20" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="20" cy="26" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="26" cy="26" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="23" cy="14" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="22" y1="31" x2="22" y2="37" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="14" y1="37" x2="30" y2="37" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
  return (
    <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
      <rect x="8" y="6" width="16" height="32" rx="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
      <rect x="20" y="6" width="16" height="32" rx="1.5" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="18" cy="22" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="18" y1="24.5" x2="18" y2="29" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

export default function BookingSection() {
  const [step, setStep] = useState<Step>(1);
  const [sel, setSel] = useState<Station|null>(null);
  const [date, setDate] = useState(todayStr());
  const [slot, setSlot] = useState<string|null>(null);
  const [dur, setDur] = useState(1);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<Booking|null>(null);

useEffect(() => {
  setLoading(true);
  setSlot(null);
  getBookingsForDate(date).then(setBookings).catch(()=>{}).finally(()=>setLoading(false));
}, [date]);

useEffect(() => {
  if (step === 3) {
    setLoading(true);
    getBookingsForDate(date).then(setBookings).catch(()=>{}).finally(()=>setLoading(false));
  }
}, [step]);

  const amt = sel ? calcAmt(sel, dur) : 0;
  const isBooked = (s: string) => sel ? isSlotConflicting(bookings, sel.id, s, dur) : false;

  const handleSubmit = async () => {
  if (!sel || !slot || !name.trim() || !phone.trim()) {
    toast.error("Please fill all fields");
    return;
  }
  setSubmitting(true);
  try {
    // Step 1: Create Razorpay order
    const orderRes = await fetch("/api/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: amt,
        receipt: `booking_${Date.now()}`,
      }),
    });
    const order = await orderRes.json();
    if (!order.id) throw new Error("Order creation failed");

    // Step 2: Open Razorpay popup
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Minus One Gaming Zone",
      description: `${sel.label} — ${slot} — ${dur}hr`,
      order_id: order.id,
      prefill: {
        name: name.trim(),
        contact: phone.trim(),
      },
      theme: { color: "#00d4ff" },
      handler: async (response: any) => {
        try {
          // Step 3: Verify payment on server
          const verifyRes = await fetch("/api/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();

          if (verifyData.verified) {
            // Step 4: Save booking to Firebase + send Telegram
            const b: Omit<Booking, "id" | "createdAt"> = {
              stationId: sel.id,
              stationLabel: sel.label,
              customerName: name.trim(),
              customerPhone: phone.trim(),
              date,
              timeSlot: slot,
              durationHours: dur,
              totalAmount: amt,
            };
            const id = await createBooking(b);
            await sendTelegramNotification({ ...b, id, paymentId: verifyData.paymentId });
            setConfirmed({ ...b, id });
            setStep(6);
            toast.success("Payment successful! Booking confirmed 🎮");
          } else {
            toast.error("Payment verification failed. Contact us.");
          }
        } catch {
          toast.error("Something went wrong after payment. Call us.");
        } finally {
          setSubmitting(false);
        }
      },
      modal: {
        ondismiss: () => {
          toast.error("Payment cancelled.");
          setSubmitting(false);
        },
      },
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.on("payment.failed", () => {
      toast.error("Payment failed. Please try again.");
      setSubmitting(false);
    });
    rzp.open();

  } catch (err) {
    toast.error("Could not initiate payment. Try again.");
    setSubmitting(false);
  }
};

  const reset = () => {
  setStep(1);
  setSel(null);
  setDate(todayStr());
  setSlot(null);
  setDur(1);
  setName("");
  setPhone("");
  setConfirmed(null);
  setSubmitting(false);
};

  return (
    <>
      <style>{`
        .book-section{background:#07071a;padding:80px 60px;border-top:1px solid rgba(255,255,255,.05)}
        .book-wrap{max-width:1280px;margin:0 auto;display:grid;grid-template-columns:300px 1fr;gap:52px;align-items:start}
        .book-eyebrow{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#00d4ff;margin-bottom:12px}
        .book-main-title{font-family:'Orbitron',sans-serif;font-weight:900;font-size:clamp(26px,3.5vw,40px);color:#fff;line-height:1.1;margin-bottom:36px}
        .step-row{display:flex;gap:14px;margin-bottom:18px;align-items:flex-start}
        .step-num{width:38px;height:38px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-family:'Orbitron',sans-serif;font-weight:700;font-size:11px;flex-shrink:0;transition:all .3s}
        .step-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:13px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:3px;transition:color .3s}
        .step-desc{font-family:'Rajdhani',sans-serif;font-size:12px;color:#444}
        .panel{background:#0d0d24;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:34px 36px}
        .panel-title{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:14px;letter-spacing:.18em;text-transform:uppercase;color:#fff;margin-bottom:26px;text-align:center}
        .step-indicator{display:flex;align-items:center;margin-bottom:32px}
        .si-dot{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Orbitron',sans-serif;font-weight:700;font-size:11px;transition:all .3s;flex-shrink:0}
        .si-label{font-family:'Rajdhani',sans-serif;font-size:9px;letter-spacing:.12em;text-transform:uppercase;margin-top:4px}
        .si-line{flex:1;height:1px;margin:0 4px;margin-bottom:18px}
        .station-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:24px}
        .station-card{background:#0a0a1e;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:20px 14px;text-align:center;cursor:pointer;transition:all .2s}
        .station-card:hover{border-color:rgba(255,255,255,.2)}
        .station-name{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#ccc;margin:12px 0 4px}
        .station-rate{font-family:'Orbitron',sans-serif;font-size:13px;margin-bottom:4px}
        .available{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:10px;letter-spacing:.1em;color:#00ff88}
        .next-btn{font-family:'Rajdhani',sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;padding:11px 30px;border-radius:5px;border:none;cursor:pointer;transition:all .2s;float:right}
        .next-btn-on{background:#00d4ff;color:#000}
        .next-btn-on:hover{box-shadow:0 0 18px rgba(0,212,255,.4)}
        .next-btn-off{background:#1a1a35;color:#444;cursor:not-allowed}
        .back-btn{font-family:'Rajdhani',sans-serif;font-size:11px;letter-spacing:.12em;color:#555;background:none;border:none;cursor:pointer;margin-bottom:22px;text-transform:uppercase;padding:0}
        .back-btn:hover{color:#00d4ff}
        .field-label{font-family:'Rajdhani',sans-serif;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#555;margin-bottom:8px}
        .field-input{background:#0a0a1e;border:1px solid rgba(255,255,255,.1);color:#e8e8f0;border-radius:6px;padding:11px 14px;font-size:14px;outline:none;width:100%;transition:border-color .15s;font-family:'Rajdhani',sans-serif}
        .field-input:focus{border-color:#00d4ff}
        .slots-wrap{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
        .slot-chip{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:11px;letter-spacing:.06em;border-radius:4px;padding:7px 12px;cursor:pointer;transition:all .15s;border:1px solid}
        .dur-wrap{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:24px}
        .dur-chip{font-family:'Rajdhani',sans-serif;font-weight:600;font-size:13px;border-radius:5px;padding:10px 22px;cursor:pointer;transition:all .15s;border:1px solid}
        .price-preview{background:#080818;border:1px solid rgba(0,212,255,.2);border-radius:10px;padding:18px 22px;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center}
        .price-amount{font-family:'Orbitron',sans-serif;font-weight:900;font-size:38px;color:#00d4ff;text-shadow:0 0 22px rgba(0,212,255,.45)}
        .summary-box{background:#080818;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:18px 20px;margin-bottom:18px}
        .summary-row{display:flex;justify-content:space-between;font-size:13px;margin-bottom:9px}
        .confirmed-wrap{text-align:center;padding:36px 0}
        @media(max-width:1024px){.book-wrap{grid-template-columns:1fr}.station-grid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:600px){.book-section{padding:60px 24px}}
      `}</style>
      <section id="booking" className="book-section">
        <div className="book-wrap">
          {/* Left */}
          <div>
            <div className="book-eyebrow">HOW IT WORKS</div>
            <h2 className="book-main-title">BOOK IN<br/>5 SIMPLE<br/>STEPS</h2>
            {[
              {n:"01",t:"CHOOSE STATION",d:"Select your preferred console or table",c:"#00d4ff"},
              {n:"02",t:"PICK DATE",d:"Choose your booking date",c:"#ff2d78"},
              {n:"03",t:"SELECT TIME",d:"Pick an available time slot",c:"#00d4ff"},
              {n:"04",t:"CHOOSE DURATION",d:"Select how long you want to play",c:"#ff2d78"},
              {n:"05",t:"CONFIRM & PLAY",d:"Enter details & confirm your booking",c:"#00d4ff"},
            ].map(({n,t,d,c},i) => {
              const active = step===i+1;
              return (
                <div key={n} className="step-row" style={{opacity:active?1:0.35,transition:"opacity .3s"}}>
                  <div className="step-num" style={{border:`1px solid ${active?c:"#1e1e38"}`,color:active?c:"#333",background:active?`${c}11`:"transparent"}}>{n}</div>
                  <div>
                    <div className="step-title" style={{color:active?"#fff":"#444"}}>{t}</div>
                    <div className="step-desc">{d}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel */}
          <div className="panel">
            {/* Step indicator */}
            {step<6 && (
              <div className="step-indicator">
                {STEP_LABELS.map((l,i) => {
                  const n=i+1; const done=step>n; const active=step===n;
                  return (
                    <div key={l} style={{display:"flex",alignItems:"center",flex:i<4?"1":"0"}}>
                      <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                        <div className="si-dot" style={{border:`2px solid ${done||active?"#00d4ff":"#2a2a4a"}`,background:done?"#00d4ff":active?"rgba(0,212,255,.1)":"transparent",color:done?"#000":active?"#00d4ff":"#333"}}>{done?"✓":n}</div>
                        <div className="si-label" style={{color:active?"#00d4ff":"#333"}}>{l}</div>
                      </div>
                      {i<4 && <div className="si-line" style={{background:done?"#00d4ff":"#1a1a35"}}/>}
                    </div>
                  );
                })}
              </div>
            )}

            {/* STEP 1 */}
            {step===1 && <>
              <div className="panel-title">CHOOSE YOUR STATION</div>
              <div className="station-grid">
                {STATIONS.map(s => {
                  const c=stationColor(s.type); const active=sel?.id===s.id;
                  return (
                    <div key={s.id} className="station-card" onClick={()=>setSel(s)}
                      style={{borderColor:active?c:"rgba(255,255,255,.08)",boxShadow:active?`0 0 16px ${c}33`:"none"}}>
                      <div style={{display:"flex",justifyContent:"center",filter:`drop-shadow(0 0 8px ${active?c:"transparent"})`}}>
                        <StationIcon type={s.type} color={active?c:"#444"} size={44}/>
                      </div>
                      <div className="station-name" style={{color:active?"#fff":"#888"}}>{s.shortLabel}</div>
                      <div className="station-rate" style={{color:c}}>₹{s.ratePerHour} <span style={{fontSize:10,color:"#555",fontFamily:"'Rajdhani',sans-serif"}}>/{s.rateUnit==="per hour"?"hr":"game"}</span></div>
                      <div className="available">AVAILABLE</div>
                    </div>
                  );
                })}
              </div>
              <div style={{overflow:"hidden"}}><button className={`next-btn ${sel?"next-btn-on":"next-btn-off"}`} disabled={!sel} onClick={()=>setStep(2)}>NEXT →</button></div>
            </>}

            {/* STEP 2 */}
            {step===2 && <>
              <button className="back-btn" onClick={()=>setStep(1)}>← BACK</button>
              <div className="panel-title">PICK YOUR DATE</div>
              <div className="field-label">Select date</div>
              <input type="date" className="field-input" style={{maxWidth:280}} value={date} min={todayStr()} onChange={e=>{setDate(e.target.value);setSlot(null);}}/>
              <div style={{overflow:"hidden",marginTop:28}}><button className="next-btn next-btn-on" onClick={()=>setStep(3)}>NEXT →</button></div>
            </>}

            {/* STEP 3 */}
            {step===3 && sel && <>
              <button className="back-btn" onClick={()=>setStep(2)}>← BACK</button>
              <div className="panel-title">SELECT TIME SLOT</div>
              {loading && <div style={{color:"#555",fontSize:12,marginBottom:12,fontFamily:"'Rajdhani',sans-serif"}}>Checking availability…</div>}
              <div className="slots-wrap">
                {TIME_SLOTS.map(s => {
                  const dis=isBooked(s); const active=slot===s;
                  return (
                    <button key={s} disabled={dis} onClick={()=>setSlot(s)} className="slot-chip"
                      style={{background:active?"#00d4ff":dis?"transparent":"#0a0a1e",color:active?"#000":dis?"#2a2a4a":"#888",borderColor:active?"#00d4ff":dis?"#1a1a35":"#222",textDecoration:dis?"line-through":"none",cursor:dis?"not-allowed":"pointer"}}>
                      {s}
                    </button>
                  );
                })}
              </div>
              <div style={{overflow:"hidden"}}><button className={`next-btn ${slot?"next-btn-on":"next-btn-off"}`} disabled={!slot} onClick={()=>setStep(4)}>NEXT →</button></div>
            </>}

            {/* STEP 4 */}
            {step===4 && sel && <>
              <button className="back-btn" onClick={()=>setStep(3)}>← BACK</button>
              <div className="panel-title">CHOOSE DURATION</div>
              <div className="dur-wrap">
                {DURATIONS.map(d => (
                  <button key={d.value} onClick={()=>setDur(d.value)} className="dur-chip"
                    style={{background:dur===d.value?"#00d4ff":"#0a0a1e",color:dur===d.value?"#000":"#888",borderColor:dur===d.value?"#00d4ff":"#222"}}>
                    {d.label}
                  </button>
                ))}
              </div>
              <div className="price-preview">
                <div>
                  <div className="field-label" style={{marginBottom:6}}>TOTAL AMOUNT</div>
                  <div className="price-amount">₹{amt}</div>
                  <div style={{fontSize:11,color:"#444",fontFamily:"'Rajdhani',sans-serif",marginTop:4}}>
                    {sel.type==="pool"?`${Math.ceil(dur*2)} games × ₹${sel.ratePerHour}`:`${dur}hr × ₹${sel.ratePerHour}/hr`}
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontFamily:"'Rajdhani',sans-serif",fontSize:13,color:"#777"}}>{sel.label}</div>
                  <div style={{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:15,color:"#fff"}}>{slot}</div>
                  <div style={{fontFamily:"'Rajdhani',sans-serif",fontSize:12,color:"#555"}}>{date}</div>
                </div>
              </div>
              <div style={{overflow:"hidden"}}><button className="next-btn next-btn-on" onClick={()=>setStep(5)}>NEXT →</button></div>
            </>}

            {/* STEP 5 */}
            {step===5 && sel && <>
              <button className="back-btn" onClick={()=>setStep(4)}>← BACK</button>
              <div className="panel-title">CONFIRM & PLAY</div>
              <div style={{display:"flex",flexDirection:"column",gap:16,marginBottom:20}}>
                <div>
                  <div className="field-label">YOUR NAME</div>
                  <input className="field-input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)}
                    onFocus={e=>e.target.style.borderColor="#00d4ff"} onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.1)"}/>
                </div>
                <div>
                  <div className="field-label">PHONE NUMBER</div>
                  <input className="field-input" placeholder="+91 XXXXX XXXXX" type="tel" value={phone} onChange={e=>setPhone(e.target.value)}
                    onFocus={e=>e.target.style.borderColor="#00d4ff"} onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.1)"}/>
                </div>
              </div>
              <div className="summary-box">
                <div style={{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:10,letterSpacing:".2em",textTransform:"uppercase",color:"#00d4ff",marginBottom:14}}>BOOKING SUMMARY</div>
                {[["Station",sel.label],["Date",date],["Time",slot||""],["Duration",DURATIONS.find(d=>d.value===dur)?.label||""],["Amount to Pay",`₹${amt}`]].map(([k,v])=>(
                  <div key={k} className="summary-row">
                    <span style={{color:"#555",fontFamily:"'Rajdhani',sans-serif"}}>{k}</span>
                    <span style={{color:k==="Amount to Pay"?"#00d4ff":"#ccc",fontFamily:"'Rajdhani',sans-serif",fontWeight:600}}>{v}</span>
                  </div>
                ))}
              </div>
              <p style={{fontSize:11,color:"#444",fontFamily:"'Rajdhani',sans-serif",marginBottom:18}}>Payment collected at venue · Arrive 5 min before your slot</p>
              <button onClick={handleSubmit} disabled={submitting||!name.trim()||!phone.trim()}
                style={{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:13,letterSpacing:".14em",textTransform:"uppercase",background:(!submitting&&name.trim()&&phone.trim())?"#00d4ff":"#1a1a35",color:(!submitting&&name.trim()&&phone.trim())?"#000":"#444",border:"none",padding:"14px",borderRadius:5,width:"100%",cursor:"pointer",transition:"all .2s"}}>
                {submitting?"CONFIRMING...":"CONFIRM BOOKING"}
              </button>
            </>}

            {/* STEP 6 */}
            {step===6 && confirmed && (
              <div className="confirmed-wrap">
                <div style={{fontSize:72,marginBottom:14}}>🎮</div>
                <div style={{fontFamily:"'Orbitron',sans-serif",fontWeight:900,fontSize:32,color:"#00d4ff",textShadow:"0 0 28px rgba(0,212,255,.5)",marginBottom:8}}>BOOKED!</div>
                <div style={{fontFamily:"'Rajdhani',sans-serif",color:"#666",marginBottom:28}}>Your slot is confirmed. See you at Minus One!</div>
                <div className="summary-box" style={{maxWidth:320,margin:"0 auto 24px",textAlign:"left"}}>
                  {[["Station",confirmed.stationLabel],["Date",confirmed.date],["Time",confirmed.timeSlot],["Name",confirmed.customerName],["Amount",`₹${confirmed.totalAmount}`]].map(([k,v])=>(
                    <div key={k} className="summary-row">
                      <span style={{color:"#555",fontFamily:"'Rajdhani',sans-serif"}}>{k}</span>
                      <span style={{color:k==="Amount"?"#00d4ff":"#ccc",fontFamily:"'Rajdhani',sans-serif",fontWeight:600}}>{v}</span>
                    </div>
                  ))}
                </div>
                <button onClick={reset} style={{fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:12,letterSpacing:".14em",textTransform:"uppercase",background:"#00d4ff",color:"#000",border:"none",padding:"12px 32px",borderRadius:5,cursor:"pointer"}}>BOOK ANOTHER</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
