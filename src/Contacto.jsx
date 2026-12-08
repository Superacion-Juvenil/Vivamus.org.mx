import { useState } from 'react';
import { CONTACTO, INTERESES } from './content';

const CORREO_VALIDO = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Sin backend: al enviar se abre el correo de la persona con el mensaje listo.
// Para recibirlo directo, conecta handleSubmit a un servicio de formularios (Formspree, etc.).
export default function Contacto({ interes, setInteres }) {
  const [datos, setDatos] = useState({ nombre: '', correo: '', telefono: '', mensaje: '' });
  const [error, setError] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const actual = INTERESES.find((i) => i.id === interes) || INTERESES[0];
  const campo = (k) => (e) => { setDatos({ ...datos, [k]: e.target.value }); setError(false); setEnviado(false); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!datos.nombre.trim() || !CORREO_VALIDO.test(datos.correo.trim())) { setError(true); return; }
    const asunto = `Carrera Vivamus · ${actual.label} · ${datos.nombre.trim()}`;
    const cuerpo = `Nombre: ${datos.nombre}\nCorreo: ${datos.correo}\nTeléfono: ${datos.telefono}\nInterés: ${actual.label}\n\n${datos.mensaje}`;
    window.location.href = `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  };

  return (
    <section id="contacto">
      <div className="wrap section" style={{ display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
        <div className="stack" style={{ flex: '1 1 380px', minWidth: 0 }}>
          <div className="eyebrow">Contacto</div>
          <h2 className="titulo" style={{ fontSize: 'clamp(44px, 5vw, 68px)', lineHeight: 0.95, letterSpacing: -2 }}>Escríbenos</h2>
          <p className="texto">¿Quieres ser voluntario, que tu empresa sea aliada o tienes dudas sobre la carrera? Déjanos tus datos y te contactamos.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, fontSize: 16 }}>
            <b style={{ fontSize: 17, lineHeight: 1.4 }}>Superación Juvenil ABP<br />{CONTACTO.direccion}</b>
            <a href={CONTACTO.telefonoLink} style={{ textDecoration: 'none', color: 'var(--grafito)' }}>Tel. {CONTACTO.telefono}</a>
            <a href={`mailto:${CONTACTO.correo}`} style={{ textDecoration: 'none', color: 'var(--azul)', fontWeight: 700 }}>{CONTACTO.correo}</a>
          </div>
        </div>
        <form className="form" onSubmit={handleSubmit} noValidate style={{ flex: '1 1 480px', minWidth: 0 }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <legend style={{ fontSize: 15, fontWeight: 700, padding: 0, marginBottom: 10 }}>Me interesa</legend>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {INTERESES.map((i) => (
                <button key={i.id} type="button" className="pastilla" aria-pressed={interes === i.id} onClick={() => setInteres(i.id)}>{i.label}</button>
              ))}
            </div>
          </fieldset>
          <label>Nombre
            <input type="text" value={datos.nombre} onChange={campo('nombre')} autoComplete="name" required />
          </label>
          <div className="form__doble">
            <label>Correo electrónico
              <input type="email" value={datos.correo} onChange={campo('correo')} autoComplete="email" required />
            </label>
            <label>Teléfono
              <input type="tel" value={datos.telefono} onChange={campo('telefono')} autoComplete="tel" />
            </label>
          </div>
          <label>Mensaje
            <textarea rows={5} value={datos.mensaje} onChange={campo('mensaje')} placeholder={actual.ayuda} />
          </label>
          {error && <div role="alert" className="aviso-error">Escribe tu nombre y un correo válido para poder contactarte.</div>}
          {enviado && <div role="status" className="aviso-ok">¡Gracias! Abrimos tu correo con el mensaje listo; solo dale enviar.</div>}
          <button type="submit" className="btn btn--azul btn--lg" style={{ alignSelf: 'flex-start', letterSpacing: 1 }}>ENVIAR MENSAJE</button>
        </form>
      </div>
    </section>
  );
}
