import { useState } from 'react';

// Cada posición representa una bombilla en el árbol.
const lights = [
  [49,26],[43,35],[55,38],[39,46],[51,48],[61,49],[35,58],
  [45,61],[57,59],[65,62],[29,72],[40,73],[51,75],[62,74],[72,73],
];
const colors = ['#ffe1a0', '#eb7565', '#f4c572', '#b8ddd1'];

export default function Arbol({ initialLights = true }) {
  const [lit, setLit] = useState(initialLights);
  const [snow, setSnow] = useState(false);

  return (
    <div className="tree-card">
      <div className={`scene ${lit ? 'is-lit' : ''}`}>
        <div className="scene-top"><span>✦</span> Que nunca se apague la ilusión <span>✦</span></div>
        <div className="moon" aria-hidden="true" />
        <div className="stars" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 8) % 97}%`, top: `${(i * 23 + 13) % 77}%`, opacity: 0.3 + (i % 5) * 0.15 }} />)}
        </div>
        <div className="ground" aria-hidden="true" />
        <div className="tree" role="img" aria-label={lit ? 'Árbol navideño con luces encendidas' : 'Árbol navideño con luces apagadas'}>
          <div className="tree-star">★</div>
          <div className="trunk" />
          <div className="tier tier-bottom" />
          <div className="tier tier-middle" />
          <div className="tier tier-top" />
          {lights.map(([x, y], i) => <span className="light" key={i} style={{ left: `${x}%`, top: `${y}%`, '--bulb': colors[i % colors.length] }} />)}
          <div className="gift gift-red"><i /></div>
          <div className="gift gift-gold"><i /></div>
        </div>
        {snow && <div className="snowfall" aria-hidden="true">
          {Array.from({ length: 32 }, (_, i) => <span key={i} style={{ left: `${(i * 31 + 7) % 100}%`, animationDelay: `-${(i * 0.73) % 9}s`, animationDuration: `${5 + i % 5}s`, fontSize: `${8 + i % 12}px` }}>❄</span>)}
        </div>}
      </div>
      <div className="tree-controls">
        <button type="button" className={lit ? 'toggle active' : 'toggle'} aria-pressed={lit} onClick={() => setLit(!lit)}><span aria-hidden="true">✧</span> {lit ? 'Apagar luces' : 'Encender luces'}</button>
        <button type="button" className={snow ? 'toggle active' : 'toggle'} aria-pressed={snow} onClick={() => setSnow(!snow)}><span aria-hidden="true">❄</span> {snow ? 'Parar nieve' : 'Hacer nevar'}</button>
      </div>
    </div>
  );
}
