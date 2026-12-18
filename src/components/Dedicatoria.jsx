import { useState } from 'react';

export default function Dedicatoria({ defaultMessage }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState(defaultMessage);
  const [feedback, setFeedback] = useState('');

  const recipient = name.trim() || 'alguien especial';
  const dedication = message.trim() || defaultMessage;
  const greeting = `Para ${recipient}:\n\n¡Feliz Navidad!\n${dedication}\n\nCon todo mi cariño.`;

  async function copyGreeting() {
    try {
      await navigator.clipboard.writeText(greeting);
      setFeedback('¡Felicitación copiada!');
    } catch {
      setFeedback('No se pudo copiar. Puedes seleccionar el texto de la tarjeta y copiarlo manualmente.');
    }
  }

  return (
    <section className="dedication wrap" id="dedicatoria">
      <div className="dedication-form">
        <p className="eyebrow"><span aria-hidden="true">✧</span> De corazón a corazón</p>
        <h2>Regala unas palabras bonitas.</h2>
        <p>Personaliza tu felicitación y compártela con quien tú quieras.</p>
        <label htmlFor="recipient">¿Para quién es?</label>
        <input id="recipient" maxLength={45} value={name} onChange={(e) => { setName(e.target.value); setFeedback(''); }} placeholder="Ej. Mi familia" />
        <label htmlFor="message">Tu mensaje</label>
        <textarea id="message" rows={3} maxLength={220} value={message} onChange={(e) => { setMessage(e.target.value); setFeedback(''); }} />
        <div className="form-actions">
          <button type="button" className="primary" onClick={copyGreeting}>Copiar felicitación <span aria-hidden="true">↗</span></button>
          <button type="button" className="reset" onClick={() => { setName(''); setMessage(defaultMessage); setFeedback(''); }}>Restablecer</button>
        </div>
        <p className="feedback" role="status">{feedback}</p>
      </div>
      <div className="postcard" aria-live="polite">
        <span className="postcard-star" aria-hidden="true">✦</span>
        <p className="to">Para {recipient}</p>
        <h3>¡Feliz<br />Navidad!</h3>
        <p className="postcard-message">{dedication}</p>
        <p className="signature">Con todo mi cariño.</p>
      </div>
    </section>
  );
}
