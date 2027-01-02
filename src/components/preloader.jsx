"use client"
// Portfolio Zoom preloader: naam aur tasveer choti se bari, phir page.
// Pehle frame se saaf dikhti hai, kul waqt qareeb 1.3 second.
// Reduced motion par zoom nahi hota, sirf naam thodi der dikh kar fade hota hai.
import { useEffect, useState } from "react"

export default function Preloader() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 1400)
    return () => clearTimeout(t)
  }, [])
  if (gone) return null
  return (
    <div className="preloader" aria-hidden="true">
      <img src="/images/profile.jpg" alt="" className="preloader-photo" />
      <div className="preloader-name">Muhammad Faizan</div>
      <div className="preloader-role">Full-Stack &amp; Cloud Data Engineer</div>
      <div className="preloader-bar"><i /></div>
      <style>{`
        .preloader{position:fixed;inset:0;background:#0A0E14;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;opacity:1;animation:preOut .3s ease 1.05s forwards;pointer-events:none}
        .preloader-photo{width:104px;height:104px;object-fit:cover;object-position:top;border-radius:50%;border:2px solid #E8B85C;animation:preZoom .95s cubic-bezier(.22,1,.36,1) forwards}
        .preloader-name{font-size:clamp(26px,5vw,38px);font-weight:800;color:#E8EDF4;animation:preZoom .95s cubic-bezier(.22,1,.36,1) forwards}
        .preloader-role{color:#E8B85C;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.28em;text-transform:uppercase;animation:preRole .6s ease .25s both}
        .preloader-bar{width:160px;height:2px;background:#1E2735;border-radius:2px;overflow:hidden}
        .preloader-bar i{display:block;height:100%;width:0;background:#E8B85C;animation:preFill 1s ease forwards}
        @keyframes preZoom{from{transform:scale(.72);opacity:1}to{transform:scale(1.05);opacity:1}}
        @keyframes preRole{from{opacity:0}to{opacity:1}}
        @keyframes preFill{to{width:100%}}
        @keyframes preOut{to{opacity:0;visibility:hidden;transform:scale(1.03)}}
        @media (prefers-reduced-motion: reduce){
          .preloader{animation:preOut .3s ease 1.05s forwards}
          .preloader-photo,.preloader-name,.preloader-role{animation:none}
          .preloader-bar i{animation:none;width:100%}
        }
      `}</style>
    </div>
  )
}
