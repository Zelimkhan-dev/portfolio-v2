import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

function runLoader() {
  const loader = document.getElementById("app-loader");
  const percentEl = document.getElementById("loader-percent");
  const statusEl = document.getElementById("loader-status");
  const barSpan = document.getElementById("loader-bar-span");
  if (!loader || !percentEl || !statusEl || !barSpan) return;

  const steps = [
    { p: 18, t: "Initialisation" },
    { p: 42, t: "Chargement du design" },
    { p: 68, t: "Préparation des pages" },
    { p: 86, t: "Chargement des projets" },
    { p: 100, t: "Presque prêt" },
  ];

  let current = 0;
  let value = 0;

  function tick() {
    const target = steps[current]?.p ?? 100;
    const text = steps[current]?.t ?? "Chargement…";

    statusEl.textContent = text;

    value += Math.max(1, Math.round((target - value) * 0.18));
    if (value > target) value = target;

    percentEl.textContent = `${value}%`;
    barSpan.style.width = `${Math.max(12, value)}%`;

    if (value >= target) {
      current++;
      if (current >= steps.length) {
        loader.classList.add("hide");
        setTimeout(() => loader.remove(), 450);
        return;
      }
    }
    requestAnimationFrame(tick);
  }

  setTimeout(() => requestAnimationFrame(tick), 120);
}

runLoader();

function initScrollProgress(){
  const el = document.getElementById("scroll-progress");
  if (!el) return;

  const update = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const p = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    el.style.width = `${p}%`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

initScrollProgress();

function initToTop(){
  const btn = document.getElementById("to-top");
  if (!btn) return;

  const toggle = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (y > 320) btn.classList.add("show");
    else btn.classList.remove("show");
  };

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

initToTop();
