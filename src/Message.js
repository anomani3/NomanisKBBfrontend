import React, { useEffect } from "react";

const inject = () => {
  if (document.getElementById("msg-anim")) return;
  const s = document.createElement("style");
  s.id = "msg-anim";
  s.innerHTML = `
  @keyframes msg-in { from { transform: translateY(-10px) scale(.98); opacity:0 } to { transform:none; opacity:1 } }
  @keyframes msg-out { to { transform: translateY(-12px); opacity:0 } }
  .msg-box { position: fixed; top: 22px; right: 22px; z-index: 9999; min-width:200px; max-width:360px; padding:12px 16px; border-radius:12px; color:#fff; font-weight:700; box-shadow:0 10px 30px rgba(0,0,0,0.35); animation: msg-in .35s ease; display:flex; align-items:center; justify-content:space-between; gap:10px; }
  .msg-box.success { background: linear-gradient(90deg,#00c853,#00e676); }
  .msg-box.error { background: linear-gradient(90deg,#ff1744,#d50000); }
  .msg-box .close { background:transparent; border:none; color:rgba(255,255,255,0.95); font-size:18px; cursor:pointer; }
  `;
  document.head.appendChild(s);
};

export default function Message({ message, type = "success", onClose }) {
  useEffect(() => {
    inject();
    if (!message) return;
    const t = setTimeout(() => onClose?.(), 2600);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;
  return (
    <div className={`msg-box ${type}`}>
      <div style={{display:'flex', gap:10, alignItems:'center'}}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{opacity:.95}}>
          {type === 'success' ? (
            <path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          ) : (
            <path d="M18 6L6 18M6 6l12 12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          )}
        </svg>
        <div style={{lineHeight:1}}>{message}</div>
      </div>
      <button className="close" onClick={() => onClose?.()}>×</button>
    </div>
  );
}
