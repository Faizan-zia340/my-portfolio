"use client"
// Portfolio Zoom preloader: naam aur tasveer choti se bari, phir page.
// Kul waqt aik second se kam. Reduced motion par bilkul nahi chalti.
import { useEffect, useState } from "react"

export default function Preloader() {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGone(true)
      return
    }
    const t = setTimeout(() => setGone(true), 950)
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
        .preloader{position:fixed;inset:0;background:#0A0E14;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;animation:preOut .35s ease .8s forwards;pointer-events:none}
        .preloader-photo{width:92px;height:92px;object-fit:cover;object-position:top;border-radius:50%;border:2px solid #E8B85C;animation:preZoom .75s cubic-bezier(.22,1,.36,1) forwards}
        .preloader-name{font-size:clamp(22px,5vw,34px);font-weight:800;color:#E8EDF4;animation:preZoom .75s cubic-bezier(.22,1,.36,1) forwards}
        .preloader-role{color:#E8B85C;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.28em;text-transform:uppercase}
        .preloader-bar{width:150px;height:2px;background:#1E2735;border-radius:2px;overflow:hidden}
        .preloader-bar i{display:block;height:100%;width:0;background:#E8B85C;animation:preFill .75s ease forwards}
        @keyframes preZoom{from{transform:scale(.55);opacity:0}60%{opacity:1}to{transform:scale(1.06);opacity:1}}
        @keyframes preFill{to{width:100%}}
        @keyframes preOut{to{opacity:0;visibility:hidden;transform:scale(1.04)}}
        @media (prefers-reduced-motion: reduce){.preloader{display:none}}
      `}</style>
    </div>
  )
}
