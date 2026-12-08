import { useState } from 'react';
import { EVENTO, PRECIOS, LINKS, CONTACTO, KIT, GALERIA, FAQS, ALIADOS, ALIADOS_DESTACADOS } from './content';

const EXT = { target: '_blank', rel: 'noopener noreferrer' };

export function Carriles({ variante = '' }) {
  return (
    <div className={`carriles ${variante}`} aria-hidden="true">
      <span /><span /><span />
    </div>
  );
}

function Reloj() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
    </svg>
  );
}

function Check({ color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Incluido">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

// Botón de inscripción: activo cuando EVENTO.inscripcionesAbiertas es true; si no, muestra "Próximamente".
export function BotonInscripcion({ texto, textoPronto, oscuro = false, className = 'btn btn--naranja' }) {
  if (EVENTO.inscripcionesAbiertas) {
    return <a href={LINKS.inscripcion} {...EXT} className={className}>{texto}</a>;
  }
  return (
    <span role="status" className={`pronto${oscuro ? ' pronto--oscuro' : ''}`}>
      <Reloj />{textoPronto}
    </span>
  );
}

export function Hero({ ir }) {
  return (
    <section className="hero">
      <img className="hero__img" src="/img/hero.jpg" alt="Salida de la Carrera Vivamus en Plaza Zaragoza, cientos de corredores con playera verde" />
      <div className="hero__velo" />
      <Carriles />
      <div className="wrap hero__contenido">
        <div className="stack" style={{ maxWidth: 620, gap: 20 }}>
          <div className="eyebrow eyebrow--verde">La carrera más animada de México</div>
          <h1>Corre en familia por los valores</h1>
          <p className="texto" style={{ fontSize: 19, color: 'var(--azul-claro)' }}>
            5K y 10K en el corazón de Monterrey, con porras en todo el recorrido. Cada inscripción impulsa la formación de jóvenes en Superación Juvenil.
          </p>
          <div className="btn-group" style={{ marginTop: 8 }}>
            <a href="#carrera" onClick={ir('carrera')} className="btn btn--naranja btn--lg">
              {EVENTO.inscripcionesAbiertas ? `Inscríbete a la edición ${EVENTO.edicion}` : `Inscripciones próximamente · Edición ${EVENTO.edicion}`}
            </a>
            <span className="chip">{EVENTO.fechaCorta} · {EVENTO.lugar}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const VIDEO_ID = 'duxDrg-8f88';

// Video de YouTube "ligero": muestra la portada y carga el reproductor solo al dar clic.
export function Video() {
  const [play, setPlay] = useState(false);
  return (
    <section className="oscuro" aria-label="Video de la Carrera Vivamus">
      <Carriles variante="carriles--sm" />
      <div className="wrap section video-sec">
        <div className="stack" style={{ gap: 14 }}>
          <div className="eyebrow eyebrow--verde">Vive la experiencia</div>
          <h2 className="titulo">Así se vive la carrera más animada de México</h2>
          <p className="texto" style={{ color: 'var(--texto-claro)', fontSize: 17 }}>Porras, familias, voluntarios y miles de playeras verdes. Dale play y siente la salida.</p>
        </div>
        <div className="video">
          {play ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title="Video de la Carrera Vivamus-Merco"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button type="button" className="video__portada" onClick={() => setPlay(true)} aria-label="Reproducir video de la Carrera Vivamus">
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt=""
                loading="lazy"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallback) { img.dataset.fallback = '1'; img.src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`; }
                  else if (img.dataset.fallback === '1') { img.dataset.fallback = '2'; img.src = '/img/hero.jpg'; }
                }}
              />
              <span className="video__velo" />
              <span className="video__play" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="video__etiqueta">Ver video</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export function Cifras() {
  const cifras = [
    { n: '15', t: 'ediciones corriendo', d: 'Una tradición familiar en Monterrey', c: 'var(--verde)' },
    { n: EVENTO.cupo, t: 'lugares por edición', d: 'Cupo limitado: inscríbete a tiempo', c: 'var(--azul)' },
    { n: '5K · 10K', t: 'para todos los niveles', d: 'Corre, trota o camina en familia', c: 'var(--naranja)' },
  ];
  return (
    <section aria-label="Vivamus en números">
      <div className="wrap cifras">
        {cifras.map((c) => (
          <div key={c.t} className="cifra" style={{ borderLeftColor: c.c }}>
            <b>{c.n}</b><strong>{c.t}</strong><p>{c.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Causa({ ir }) {
  return (
    <section style={{ background: 'var(--verde-bruma)' }}>
      <div className="wrap section split">
        <div style={{ position: 'relative' }}>
          <img className="foto-redonda" src="/img/voluntarios.jpg" alt="Dos voluntarios de espaldas con playera amarilla que dice Soy voluntario Vivamus" />
          <div className="sello">
            <div className="eyebrow eyebrow--verde" style={{ letterSpacing: 2 }}>Nuestra gente</div>
            <div style={{ fontSize: 18, fontWeight: 800, fontStyle: 'italic', marginTop: 4 }}>es nuestra fuerza</div>
          </div>
        </div>
        <div className="stack">
          <div className="eyebrow">Una carrera con causa</div>
          <h2 className="titulo">Cada kilómetro forma a un joven</h2>
          <p className="texto">Vivamus es la carrera de Superación Juvenil ABP. Lo que se recauda impulsa programas preventivos para jóvenes de 13 a 25 años: ambientes donde aprenden, viven y transmiten una cultura de valores humanos.</p>
          <p className="texto">Por eso no es una carrera más. Es una fiesta donde voluntarios de todas las edades animan durante todo el recorrido, y donde llegas a la meta acompañado.</p>
          <div className="btn-group" style={{ marginTop: 6 }}>
            <a href={LINKS.superacionJuvenil} {...EXT} className="btn btn--noche">Conoce Superación Juvenil</a>
            <a href="#causa" onClick={ir('causa')} className="btn btn--borde">Dona a la causa</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Galeria() {
  return (
    <section aria-label="Así se vive Vivamus">
      <div className="wrap section stack" style={{ gap: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div className="stack" style={{ gap: 12, maxWidth: 620 }}>
            <div className="eyebrow">Así se vive</div>
            <h2 className="titulo">Compañerismo, motivación y alegría</h2>
          </div>
          <p className="texto" style={{ fontSize: 16, maxWidth: 380 }}>Abuelos, papás, hijos, amigos y hasta luchadores. En Vivamus cada quien corre a su ritmo y nadie corre solo.</p>
        </div>
        <div className="galeria">
          {GALERIA.map((g, i) => g.texto ? (
            <div key={i} className="bloque">{g.texto}</div>
          ) : (
            <div key={i} className={[g.grande && 'grande', g.ancho && 'ancho'].filter(Boolean).join(' ')}>
              <img src={g.src} alt={g.alt} loading="lazy" style={{ objectPosition: g.pos }} />
              {g.etiqueta && <div className="etiqueta">{g.etiqueta}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Carrera() {
  return (
    <section className="oscuro">
      <div className="wrap section stack" style={{ gap: 36 }}>
        <div className="carrera__cabeza">
          <div className="stack" style={{ gap: 12 }}>
            <div className="eyebrow eyebrow--verde">La carrera</div>
            <h2 className="titulo">Elige tu distancia</h2>
            <p className="texto" style={{ fontSize: 17, color: 'var(--texto-claro)' }}>
              {EVENTO.fechaLarga}. Salida y meta en {EVENTO.direccionSalida}, con recorrido por el {EVENTO.recorrido}. Medalla para todos los que crucen la meta.
            </p>
          </div>
          <figure className="carrera__foto">
            <img src="/img/voluntarios-naranja.jpg" alt="Tres jóvenes del equipo Vivamus sonriendo con playera naranja de la carrera" loading="lazy" />
            <figcaption>Te esperamos en la salida</figcaption>
          </figure>
        </div>
        <div className="distancias">
          <div className="distancia">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="distancia__km">10K</div><div className="distancia__hora">Salida 7:00 a. m.</div>
            </div>
            <p className="texto" style={{ fontSize: 16 }}>Para quienes buscan un reto. Trofeo a los tres primeros lugares generales, rama varonil y femenil.</p>
            <div className="distancia__pie">
              <div><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, color: 'var(--gris)' }}>DESDE</div><div style={{ fontSize: 26, fontWeight: 800 }}>{PRECIOS.regular} MXN</div></div>
              <BotonInscripcion texto="Inscríbete al 10K" textoPronto="10K · Próximamente" className="btn btn--naranja btn--sm" />
            </div>
          </div>
          <div className="distancia distancia--verde">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="distancia__km">5K</div><div className="distancia__hora">Salida 7:20 a. m.</div>
            </div>
            <p className="texto" style={{ fontSize: 16, color: 'var(--noche)' }}>La favorita de las familias: corre, trota o camina con los tuyos. Trofeo a los tres primeros lugares generales por rama.</p>
            <div className="distancia__pie">
              <div><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2 }}>DESDE</div><div style={{ fontSize: 26, fontWeight: 800 }}>{PRECIOS.regular} MXN</div></div>
              <BotonInscripcion texto="Inscríbete al 5K" textoPronto="5K · Próximamente" oscuro className="btn btn--noche btn--sm" />
            </div>
          </div>
        </div>
        <div className="info-grid">
          <div className="info"><b>ENTREGA DE KITS</b><p>{EVENTO.entregaKits}</p></div>
          <div className="info"><b>TU KIT INCLUYE</b><p>Playera oficial, número de corredor, banner «Yo corro por…» y chip desechable</p></div>
          <div className="info"><b>AL CRUZAR LA META</b><p>Medalla conmemorativa y kit de recuperación para todos</p></div>
        </div>
        <div className="precios">
          <div className="precios__cabeza">
            <div>
              <div className="eyebrow eyebrow--verde">Inscripciones</div>
              <h3 className="titulo" style={{ fontSize: 'clamp(30px, 3.4vw, 44px)', marginTop: 10 }}>¡Participa con nosotros!</h3>
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, color: 'var(--texto-claro)', maxWidth: 420 }}>
              {EVENTO.inscripcionesAbiertas ? 'Inscríbete en asdeporte.com.' : 'Las inscripciones abren muy pronto en asdeporte.com.'} Mismo precio para 5K y 10K.
            </p>
          </div>
          <div className="precios__grid">
            <div className="precio">
              <div className="precio__tipo">Regular</div>
              <div className="precio__monto">{PRECIOS.regular}<small>MXN</small></div>
              <div className="precio__nota">{PRECIOS.regularHasta}</div>
            </div>
            <div className="precio precio--extemp">
              <div className="precio__tipo">Extemporánea</div>
              <div className="precio__monto">{PRECIOS.extemporanea}<small>MXN</small></div>
              <div className="precio__nota">{PRECIOS.extemporaneaDesde}</div>
            </div>
            <div className="precio precio--causa">
              <span className="precio__sello">Más impacto</span>
              <div className="precio__tipo">Corredor con causa</div>
              <div className="precio__monto">{PRECIOS.conCausa}<small>MXN</small></div>
              <div className="precio__nota">{PRECIOS.conCausaHasta} · incluye playera edición limitada y zona exclusiva</div>
            </div>
          </div>
          <div className="precios__pie">
            <BotonInscripcion texto="¡Inscríbete aquí!" textoPronto="Inscripciones próximamente" className="btn btn--naranja btn--lg" />
            <span>+ comisión por inscripción en línea · El día de la carrera no hay inscripciones ni entrega de kits.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ruta() {
  return (
    <section style={{ background: 'var(--verde-claro)' }} aria-label="Ruta de la carrera">
      <div className="wrap section ruta">
        <div className="stack" style={{ gap: 16 }}>
          <div className="eyebrow">El recorrido</div>
          <h2 className="titulo">Corre por el corazón de Monterrey</h2>
          <p className="texto">Salimos de Plaza Zaragoza y corremos por el {EVENTO.recorrido}, junto al río Santa Catarina. El 5K da la vuelta antes; el 10K llega hasta la altura de Parque España.</p>
          <ul className="ruta__datos">
            <li><span className="ruta__punto" style={{ background: 'var(--noche)' }} />Salida y meta · Calle Ignacio Zaragoza, Plaza Zaragoza Centro</li>
            <li><span className="ruta__punto" style={{ background: '#F04E23' }} />Recorrido 5K · sale 7:20 a. m.</li>
            <li><span className="ruta__punto" style={{ background: '#0D4EA6' }} />Recorrido 10K · sale 7:00 a. m.</li>
            <li><span className="ruta__punto" style={{ background: 'var(--verde)' }} />Sanitarios y ambulancia en salida y meta</li>
          </ul>
          <a href="/img/ruta-vivamus.webp" target="_blank" rel="noopener noreferrer" className="btn btn--borde" style={{ alignSelf: 'flex-start' }}>Ver mapa en grande</a>
        </div>
        <a href="/img/ruta-vivamus.webp" target="_blank" rel="noopener noreferrer" className="ruta__mapa" aria-label="Abrir el mapa de la ruta en grande">
          <img src="/img/ruta-vivamus.webp" alt="Mapa de la ruta 5K y 10K: salida y meta en Plaza Zaragoza, recorrido por Constitución y Morones Prieto junto al río Santa Catarina; el 10K llega a la altura de Parque España" loading="lazy" />
        </a>
      </div>
    </section>
  );
}

export function ConCausa() {
  return (
    <section>
      <div className="wrap section split" style={{ gap: 48 }}>
        <div className="stack" style={{ flexBasis: 380, gap: 16 }}>
          <div className="eyebrow">Corredor con causa</div>
          <h2 className="titulo">Corre y sostén la causa</h2>
          <p className="texto">Con un donativo de {PRECIOS.conCausa} MXN tu inscripción se vuelve una aportación directa a los programas formativos y de desarrollo humano de Superación Juvenil, A.B.P.</p>
          <p className="texto">Además recibes la playera conmemorativa de edición limitada y acceso a la zona exclusiva.</p>
          <div className="btn-group" style={{ marginTop: 6 }}>
            <BotonInscripcion texto={`Inscríbete con causa · ${PRECIOS.conCausa}`} textoPronto="Con causa · Próximamente" />
            <a href={LINKS.superacionJuvenil} {...EXT} className="btn btn--borde">Conoce la causa</a>
          </div>
          <figure className="causa__foto">
            <img src="/img/corredor-con-causa.jpg" alt="Corredor sonriente con playera blanca de Corredor con Causa y número 521" loading="lazy" />
            <figcaption>Corredor con causa</figcaption>
          </figure>
        </div>
        <div className="tabla" style={{ flexBasis: 480 }}>
          <div className="tabla__fila tabla__cabeza">
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: 'var(--gris)' }}>MODALIDAD 5K · 10K</span>
            <span className="tabla__plan">General<em>{PRECIOS.regular}</em></span>
            <span className="tabla__plan tabla__plan--causa">Con causa<em>{PRECIOS.conCausa}</em></span>
          </div>
          {KIT.map((k) => (
            <div key={k.nombre} className="tabla__fila">
              <span>{k.nombre}</span>
              <span>{k.general ? <Check color="#3E7B1F" /> : <span style={{ color: '#9AA6B5', fontWeight: 700 }} aria-label="No incluido">—</span>}</span>
              <span><Check color="#0B2545" /></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Voluntarios({ irContacto }) {
  return (
    <section>
      <div className="wrap section split" style={{ flexWrap: 'wrap-reverse' }}>
        <div className="stack">
          <div className="eyebrow">Soy voluntario Vivamus</div>
          <h2 className="titulo">La porra más grande de Monterrey</h2>
          <p className="texto">Hidratación, registro, entrega de kits, meta y porras. Si no corres, súmate al equipo que hace de Vivamus una fiesta: jóvenes, familias, escuelas y empresas.</p>
          <div className="tags"><span>Porras</span><span>Hidratación</span><span>Entrega de kits</span><span>Meta</span></div>
          <a href="#contacto" onClick={irContacto('voluntario')} className="btn btn--azul" style={{ alignSelf: 'flex-start', marginTop: 6 }}>Quiero ser voluntario</a>
        </div>
        <img className="foto-redonda" style={{ objectPosition: 'center 30%' }} src="/img/grupo.jpg" alt="Grupo de cinco voluntarios jóvenes con playeras de Vivamus sonriendo" />
      </div>
    </section>
  );
}

export function Aliados({ irContacto }) {
  return (
    <section style={{ background: 'var(--verde-bruma)' }}>
      <div className="wrap section stack" style={{ gap: 44 }}>
        <div className="split" style={{ gap: 32, alignItems: 'flex-end' }}>
          <div className="stack" style={{ gap: 14 }}>
            <div className="eyebrow">Aliados</div>
            <h2 className="titulo" style={{ fontSize: 'clamp(30px, 3.6vw, 44px)', lineHeight: 1.02 }}>Gracias a Merco y a todas las marcas que corren con nosotros</h2>
          </div>
          <div className="stack" style={{ gap: 16 }}>
            <p className="texto" style={{ fontSize: 17 }}>Tu empresa puede ser parte de la próxima edición: playera, arco de meta, stand y presencia en redes, mientras impulsas la formación de jóvenes.</p>
            <a href="#contacto" onClick={irContacto('patrocinio')} className="btn btn--noche" style={{ alignSelf: 'flex-start' }}>Quiero ser aliado</a>
          </div>
        </div>
        <div className="aliados-panel">
          <div className="aliados__bloque">
            <div className="aliados__rotulo">Patrocinador principal</div>
            <img className="aliados__merco" src="/img/aliados/merco.png" alt="Merco Supermercado" />
          </div>
          <div className="aliados__bloque">
            <div className="aliados__rotulo">Aliados 2026</div>
            <ul className="aliados aliados--destacados">
              {ALIADOS_DESTACADOS.map((a) => (
                <li key={a.id}><img src={`/img/aliados/${a.id}.png`} alt={a.nombre} loading="lazy" /></li>
              ))}
            </ul>
            <ul className="aliados">
              {ALIADOS.map((a) => (
                <li key={a.id}><img src={`/img/aliados/${a.id}.png`} alt={a.nombre} loading="lazy" /></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Preguntas() {
  const [abierta, setAbierta] = useState(0);
  return (
    <section>
      <div className="wrap section" style={{ display: 'flex', flexWrap: 'wrap', gap: 48 }}>
        <div className="stack" style={{ flex: '1 1 300px', minWidth: 0, gap: 14 }}>
          <div className="eyebrow">Preguntas frecuentes</div>
          <h2 className="titulo">Todo listo para la salida</h2>
          <p className="texto" style={{ fontSize: 16 }}>¿Te quedó alguna duda? Escríbenos a {CONTACTO.correo} o llámanos al {CONTACTO.telefono}.</p>
        </div>
        <div style={{ flex: '2 1 520px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FAQS.map((f, i) => {
            const open = abierta === i;
            return (
              <div key={f.q} className="faq" data-open={open}>
                <button type="button" aria-expanded={open} onClick={() => setAbierta(open ? -1 : i)}>
                  <span>{f.q}</span><span aria-hidden="true">{open ? '−' : '+'}</span>
                </button>
                {open && <div className="faq__resp">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Cierre() {
  return (
    <section className="cierre" aria-label="Inscripción">
      <Carriles variante="carriles--sm carriles--noche" />
      <div className="wrap" style={{ position: 'relative', paddingTop: 80, paddingBottom: 80, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
        <h2>Nos vemos en la salida</h2>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 500, maxWidth: 520 }}>Trae a tu familia, a tus amigos y tus mejores porras. {EVENTO.fechaLarga} · {EVENTO.lugar}, Monterrey.</p>
        <div style={{ marginTop: 6 }}>
          <BotonInscripcion texto="Inscríbete ahora" textoPronto="Inscripciones próximamente" oscuro className="btn btn--noche btn--lg" />
        </div>
      </div>
    </section>
  );
}
