import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { EVENTO, LINKS, CONTACTO, TABS } from './content';
import { Hero, Cifras, Video, Causa, Galeria, Carrera, Ruta, ConCausa, Voluntarios, Aliados, Preguntas, Cierre } from './sections';
import Contacto from './Contacto';

const EXT = { target: '_blank', rel: 'noopener noreferrer' };
const IDS = TABS.map((t) => t.id);
const tabDesdeHash = () => {
  const h = window.location.hash.replace('#', '');
  return IDS.includes(h) ? h : 'inicio';
};

function App() {
  const [tab, setTab] = useState(tabDesdeHash);
  const [interes, setInteres] = useState('voluntario');
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // La barra se queda fija arriba; al bajar se compacta y toma sombra.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cada pestaña tiene su propia dirección (#carrera, #contacto…) y funciona con atrás/adelante.
  useEffect(() => {
    const onHash = () => setTab(tabDesdeHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const t = TABS.find((x) => x.id === tab);
    document.title = tab === 'inicio'
      ? `Carrera Vivamus-Merco 2027 · La carrera más animada de México`
      : `${t.nombre} · Carrera Vivamus-Merco`;
  }, [tab]);

  const ir = (id) => (e) => {
    if (e) e.preventDefault();
    window.location.hash = id === 'inicio' ? '' : id;
    setTab(id);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const irContacto = (motivo) => (e) => { setInteres(motivo); ir('contacto')(e); };

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Una carrera de <b style={{ color: '#fff' }}>Superación Juvenil ABP</b> · Monterrey, N. L.</span>
          <a href={LINKS.instagram} {...EXT} style={{ textDecoration: 'none' }}>{CONTACTO.instagram}</a>
        </div>
      </div>

      <header className="header" data-scrolled={scrolled} data-menu={menu}>
        <div className="wrap">
          <a href="#" onClick={ir('inicio')} aria-label="Carrera Vivamus, inicio">
            <img src="/img/logo-vivamus.png" alt="Logo Carrera Vivamus Merco" style={{ width: 120, height: 60, objectFit: 'contain' }} />
          </a>
          <button type="button" className="menu-btn" aria-expanded={menu} aria-controls="menu-principal" onClick={() => setMenu(!menu)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
            Menú
          </button>
          <nav id="menu-principal" className="nav" data-open={menu} aria-label="Principal">
            {TABS.map((t) => (
              <a key={t.id} href={`#${t.id}`} onClick={ir(t.id)} aria-current={tab === t.id ? 'page' : undefined}>{t.label}</a>
            ))}
          </nav>
          <div className="btn-group header__ctas" style={{ gap: 10 }}>
            <a href="#causa" onClick={ir('causa')} className="btn btn--borde btn--sm">Dona</a>
            <a href="#carrera" onClick={ir('carrera')} className="btn btn--naranja btn--sm">
              {EVENTO.inscripcionesAbiertas ? 'Inscríbete' : (<>Inscripciones <span className="badge">Pronto</span></>)}
            </a>
          </div>
        </div>
      </header>

      <main>
        {tab === 'inicio' && (<><Hero ir={ir} /><Cifras /><Video /><Causa ir={ir} /><Galeria /></>)}
        {tab === 'carrera' && (<><Carrera /><Ruta /></>)}
        {tab === 'causa' && <ConCausa />}
        {tab === 'voluntarios' && <Voluntarios irContacto={irContacto} />}
        {tab === 'aliados' && <Aliados irContacto={irContacto} />}
        {tab === 'preguntas' && <Preguntas />}
        {tab === 'contacto' && <Contacto interes={interes} setInteres={setInteres} />}
        <Cierre />
      </main>

      <footer className="footer">
        <div className="wrap" style={{ paddingTop: 56, paddingBottom: 28, display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div className="footer__cols">
            <div className="footer__col" style={{ maxWidth: 340, gap: 12 }}>
              <img src="/img/logo-vivamus-contorno.png" alt="Logo Carrera Vivamus Merco" style={{ width: 150, height: 79, objectFit: 'contain' }} />
              <div style={{ lineHeight: 1.5 }}>Una carrera familiar para promover los valores. Una carrera de <b style={{ color: '#fff' }}>Superación Juvenil ABP</b>.</div>
            </div>
            <div className="footer__col">
              <div className="footer__titulo">EXPLORA</div>
              {TABS.map((t) => <a key={t.id} href={`#${t.id}`} onClick={ir(t.id)}>{t.nombre}</a>)}
            </div>
            <div className="footer__col">
              <div className="footer__titulo">CONTACTO</div>
              <a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
              <a href={CONTACTO.telefonoLink}>{CONTACTO.telefono}</a>
              <a href={LINKS.sitio} {...EXT}>vivamus.org.mx</a>
            </div>
            <div className="footer__col">
              <div className="footer__titulo">SÍGUENOS</div>
              <a href={LINKS.instagram} {...EXT}>Instagram · {CONTACTO.instagram}</a>
              <a href={LINKS.superacionJuvenil} {...EXT}>superacionjuvenil.org</a>
            </div>
          </div>
          <div className="footer__legal">
            <span>Convocan Merco Supermercado, Superación Juvenil ABP y el municipio de Monterrey, con el aval de la Asociación de Atletismo de Nuevo León.</span>
            <a href={LINKS.avisoPrivacidad} style={{ textDecoration: 'none' }}>Aviso de privacidad</a>
          </div>
        </div>
      </footer>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
