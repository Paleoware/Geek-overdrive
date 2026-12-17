import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { activities, gallery, vendors, videos } from "./data";
import { baseUrl, publicAsset } from "./paths";

gsap.registerPlugin(ScrollTrigger, useGSAP);
type Modal = "tickets" | "social" | null;

const mapZones = {
  1: [
    {
      name: "Zona gaming y torneos",
      description: "Street Fighter 6, Mario Kart 8 Deluxe y Age of Empires IV.",
      detail:
        "Torneos de lucha: 12:00 · Torneo de estrategia: 14:30 · Demos y partidas libres durante todo el evento.",
      x: 15,
      y: 20,
    },
    {
      name: "Escenario",
      description: "Shows de música, karaoke y concursos de cosplay.",
      detail:
        "Música en vivo: 17:00 · Karaoke: 18:30 · Concurso de cosplay: 20:00.",
      x: 41,
      y: 20,
    },
    {
      name: "Zona TCG",
      description: "Pokémon y Yu-Gi-Oh! con mesas para partidas y torneos.",
      detail:
        "Torneo Pokémon: 13:00 · Torneo Yu-Gi-Oh!: 16:00 · Tradeo abierto entre rondas.",
      x: 63,
      y: 20,
    },
    {
      name: "Stands comerciales · verde",
      description: "Nova Capsule, Pixel Relic, NeoAnime Store y Otaku Vault.",
      detail: "Figuras, consolas retro, manga, blind boxes y coleccionables.",
      x: 15,
      y: 48,
    },
    {
      name: "Stands comerciales · rojo",
      description: "Panel Shift, Card//Break, Synth Threads e Ink Drive.",
      detail: "Manga, cartas, ropa, pins, prints y arte de creadores locales.",
      x: 40,
      y: 48,
    },
    {
      name: "Buffet anime",
      description: "Ramen, takoyaki, katsu sando, taiyaki y bebidas temáticas.",
      detail:
        "Pedidos disponibles durante toda la jornada. También hay opciones vegetarianas.",
      x: 68,
      y: 48,
    },
    {
      name: "Gaming PC y demos",
      description:
        "Juegos en equipo, experiencias competitivas y demos de próximos lanzamientos.",
      detail:
        "Partidas cooperativas, indies locales y pruebas de juegos nuevos.",
      x: 15,
      y: 72,
    },
    {
      name: "Celebridades invitadas",
      description: "Firmas de autógrafos y entrevistas con prensa.",
      detail: "Firmas: 13:30-15:00 y 18:00-19:30 · Entrevistas: 16:00-17:00.",
      x: 37,
      y: 72,
    },
    {
      name: "Informes y boletería",
      description: "Mesa de informes, acreditaciones y entradas.",
      detail:
        "Consultá horarios, actividades, accesibilidad y objetos perdidos.",
      x: 59,
      y: 72,
    },
    {
      name: "Baños masculinos",
      description: "Baño masculino junto a la entrada principal.",
      detail: "Acceso disponible durante todo el evento.",
      x: 68,
      y: 72,
    },
    {
      name: "Baños femeninos",
      description: "Baño femenino junto a la entrada principal.",
      detail: "Acceso disponible durante todo el evento.",
      x: 73,
      y: 72,
    },
  ],
  2: [
    {
      name: "Gaming y torneos",
      description:
        "Super Smash Bros. Ultimate, Tekken 8 y Mario Party Superstars.",
      detail:
        "Torneo Smash: 12:00 · Torneo Tekken 8: 14:00 · Mario Party por equipos: 16:00 · Partidas casuales durante todo el evento.",
      x: 18,
      y: 18,
    },
    {
      name: "TCG: venta e intercambios",
      description:
        "Cartas, mazos, sobres y accesorios para Pokémon, Yu-Gi-Oh! y Magic: The Gathering.",
      detail:
        "Intercambios abiertos durante toda la jornada. También hay fundas, álbumes, dados y deck boxes.",
      x: 48,
      y: 18,
    },
    {
      name: "Manga y merch oficial",
      description:
        "Manga, figuras, plushies y productos oficiales de anime y videojuegos.",
      detail:
        "Novedades editoriales, figuras coleccionables, peluches y productos licenciados.",
      x: 76,
      y: 18,
    },
    {
      name: "Stands de coleccionismo",
      description:
        "Figures Lab y Retro Quest: figuras, estatuas, consolas y juegos clásicos.",
      detail:
        "Figuras de colección, dioramas, consolas retro, cartuchos y ediciones especiales.",
      x: 17,
      y: 49,
    },
    {
      name: "Stands geek centrales",
      description:
        "Pixel Forge y Kawaii Corner: periféricos, papelería y accesorios.",
      detail:
        "Mousepads, teclados, cables, stickers, cuadernos, lapiceras y accesorios kawaii.",
      x: 48,
      y: 49,
    },
    {
      name: "Buffet anime",
      description: "Ramen, onigiri, takoyaki, dorayaki y bebidas temáticas.",
      detail:
        "Pedidos disponibles durante toda la jornada, con opciones vegetarianas y bebidas inspiradas en anime.",
      x: 76,
      y: 49,
    },
    {
      name: "Stands de ropa y arte",
      description:
        "Ropa inspirada en anime, pins, llaveros, prints y accesorios artesanales.",
      detail:
        "Diseños independientes, prendas temáticas, ilustraciones y productos hechos por artistas locales.",
      x: 91,
      y: 49,
    },
    {
      name: "Gaming cooperativo",
      description: "League of Legends, Valorant, Overcooked 2 e It Takes Two.",
      detail:
        "Desafíos competitivos: 13:00 · Partidas cooperativas: 15:00 · Demos y juegos nuevos durante todo el evento.",
      x: 20,
      y: 76,
    },
    {
      name: "Lounge de descanso",
      description:
        "Área tranquila para descansar, cargar dispositivos y encontrarse.",
      detail:
        "Asientos, puntos de carga y espacio de pausa para toda la comunidad.",
      x: 48,
      y: 76,
    },
    {
      name: "Manga y artículos oficiales",
      description:
        "Artbooks, manga, figuras y merchandising oficial de anime y videojuegos.",
      detail:
        "Ediciones especiales, libros de arte, coleccionables y regalos para fans.",
      x: 72,
      y: 76,
    },
  ],
} as const;

function MapPage({ onHome }: { onHome: () => void }) {
  const [floor, setFloor] = useState<1 | 2>(1);
  const [selected, setSelected] = useState<number | null>(null);
  const [tickets, setTickets] = useState(false);
  const zones = mapZones[floor];
  const active = selected === null ? null : zones[selected];
  return (
    <div className="map-shell">
      <header className="site-header">
        <button className="wordmark map-wordmark" onClick={onHome}>
          <img src={publicAsset("logo.png")} alt="GEEK OVERDRIVE" />
        </button>
        <nav>
          <button onClick={onHome}>Volver al evento</button>
          <button className="nav-ticket" onClick={() => setTickets(true)}>
            Comprar entradas <b>↗</b>
          </button>
        </nav>
      </header>
      <main className="map-main">
        <div className="map-heading">
          <p>GEEK OVERDRIVE / MAPA</p>
          <h1>
            Elegí tu
            <br />
            <em>piso.</em>
          </h1>
          <div className="floor-switch">
            <button
              className={floor === 1 ? "active" : ""}
              onClick={() => {
                setFloor(1);
                setSelected(null);
              }}
            >
              Piso 1
            </button>
            <button
              className={floor === 2 ? "active" : ""}
              onClick={() => {
                setFloor(2);
                setSelected(null);
              }}
            >
              Piso 2
            </button>
          </div>
        </div>
        <section className="map-board">
          <div className="map-image-wrap">
            <img
              src={publicAsset(`maps/floor-${floor}.png`)}
              alt={`Mapa del piso ${floor}`}
            />
            {zones.map((zone, index) => (
              <button
                key={zone.name}
                className={`map-hotspot ${selected === index ? "selected" : ""}`}
                style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                onClick={() => setSelected(index)}
                aria-label={`Ver ${zone.name}`}
              >
                <span>{zone.name}</span>
              </button>
            ))}
          </div>
          <aside className={`map-detail ${active ? "visible" : ""}`}>
            {active ? (
              <>
                <p>PISO {floor}</p>
                <h2>{active.name}</h2>
                <span>{active.description}</span>
                {"detail" in active && (
                  <p className="map-schedule">{active.detail}</p>
                )}
                <button
                  className="button button-primary"
                  onClick={() => setTickets(true)}
                >
                  Comprar entradas
                </button>
              </>
            ) : (
              <>
                <p>EXPLORÁ EL PLANO</p>
                <h2>
                  Elegí una zona
                  <br />
                  <em>para conocerla.</em>
                </h2>
                <span>
                  Hacé clic sobre un pin del mapa para ver qué vas a encontrar.
                </span>
              </>
            )}
          </aside>
        </section>
      </main>
      <MapFooter onMap={onHome} />
      {active && (
        <div
          className="map-info-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-zone-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="map-info-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="map-info-close"
              aria-label="Cerrar información"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <p>PISO {floor}</p>
            <h2 id="map-zone-title">{active.name}</h2>
            <span>{active.description}</span>
            {"detail" in active && (
              <p className="map-schedule">{active.detail}</p>
            )}
            <button
              className="button button-primary"
              onClick={() => setTickets(true)}
            >
              Comprar entradas
            </button>
          </div>
        </div>
      )}
      {tickets && (
        <div className="modal-backdrop" onClick={() => setTickets(false)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setTickets(false)}>
              ×
            </button>
            <h2>Todavía no abrimos la boletería.</h2>
            <p>
              Próximamente. Esta es una página de demostración de GEEK
              OVERDRIVE.
            </p>
            <button
              className="button button-primary"
              onClick={() => setTickets(false)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MapFooter({ onMap }: { onMap: () => void }) {
  return (
    <footer className="footer map-footer">
      <div>
        <img src={publicAsset("logo.png")} alt="GEEK OVERDRIVE" className="footer-logo" />
        <p>
          Gaming · Anime · Comics · Pop Culture
          <br />
          Una convención para toda la comunidad geek.
        </p>
      </div>
      <div className="footer-nav">
        <a
          href={baseUrl}
          onClick={(event) => {
            event.preventDefault();
            onMap();
          }}
        >
          Home
        </a>
        <a href={`${baseUrl}#gallery`}>Galería</a>
        <a href={`${baseUrl}#activities`}>Actividades</a>
        <a href={`${baseUrl}#vendors`}>Stands</a>
        <a href={`${baseUrl}#about`}>About</a>
      </div>
      <div className="socials">
        <span>Seguinos en:</span>
        {["Instagram", "YouTube", "TikTok", "Facebook"].map((social) => (
          <button key={social}>{social}</button>
        ))}
      </div>
      <small>© 2026 GEEK OVERDRIVE / PROYECTO DE DEMOSTRACIÓN · Powered by <a className="powered-by" href="https://paleoware.com" target="_blank" rel="noreferrer">Paleoware</a></small>
    </footer>
  );
}

function Countdown() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const target = useMemo(() => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Argentina/Buenos_Aires",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const value = (type: string) =>
      Number(parts.find((part) => part.type === type)?.value);
    let year = value("year");
    let month = value("month");
    const day = value("day");
    const hour = value("hour");
    if (day > 7 || (day === 7 && hour >= 10)) month += 1;
    if (month === 13) {
      month = 1;
      year += 1;
    }
    return new Date(
      `${year}-${String(month).padStart(2, "0")}-07T10:00:00-03:00`,
    );
  }, [now]);
  const delta = Math.max(0, target.getTime() - now.getTime());
  const values = [
    Math.floor(delta / 86400000),
    Math.floor(delta / 3600000) % 24,
    Math.floor(delta / 60000) % 60,
    Math.floor(delta / 1000) % 60,
  ];
  return (
    <div className="countdown">
      {values.map((value, index) => (
        <div className="time-unit" key={index}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{["DÍAS", "HORAS", "MINUTOS", "SEGUNDOS"][index]}</span>
        </div>
      ))}
    </div>
  );
}

function VideoRail() {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLVideoElement>(null);
  const advancing = useRef(false);
  const current = videos[index];
  const next = () => {
    if (advancing.current) return;
    advancing.current = true;
    setIndex((value) => (value + 1) % videos.length);
    window.setTimeout(() => {
      advancing.current = false;
    }, 250);
  };
  useEffect(() => {
    ref.current?.load();
    void ref.current?.play().catch(() => undefined);
  }, [index]);
  return (
    <div className={`video-rail ${current.portrait ? "is-portrait" : ""}`}>
      {current.portrait && (
        <video
          className="video-backdrop"
          muted
          playsInline
          autoPlay
          src={current.src}
          aria-hidden="true"
        />
      )}
      <video
        ref={ref}
        className="video-main"
        muted
        playsInline
        autoPlay
        poster={gallery[0][1]}
        src={current.src}
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentTime >= 5) next();
        }}
        onEnded={next}
      />
      <div className="video-overlay" />
    </div>
  );
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [modal, setModal] = useState<Modal>(null);
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [path, setPath] = useState(() =>
    window.location.hash === "#/mapa" ? "/mapa" : "/",
  );
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".site-header, .hero-logo, .hero-panel, .hero-actions", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
        });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) =>
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        }),
      );
      ["#gallery", "#activities"].forEach((selector) => {
        const section = document.querySelector<HTMLElement>(selector);
        if (!section) return;
        const cards = section.querySelectorAll<HTMLElement>(
          selector === "#gallery" ? ".gallery-card" : ".activity-card",
        );
        gsap.from(cards, {
          y: 34,
          opacity: 0,
          scale: 0.96,
          duration: 0.48,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: section, start: "top 78%", once: true },
        });
      });
      return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    },
    { scope: root },
  );
  useEffect(() => {
    const onPop = () =>
      setPath(window.location.hash === "#/mapa" ? "/mapa" : "/");
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);
  const goMap = () => {
    window.history.pushState({}, "", `${baseUrl}#/mapa`);
    setPath("/mapa");
    window.scrollTo(0, 0);
  };
  const goHome = () => {
    window.history.pushState({}, "", baseUrl);
    setPath("/");
    window.scrollTo(0, 0);
  };
  if (path === "/mapa") return <MapPage onHome={goHome} />;
  return (
    <div ref={root} className="site-shell">
      <header className="site-header">
        <a href="#top" className="wordmark" aria-label="GEEK OVERDRIVE inicio">
          <img src={publicAsset("logo.png")} alt="GEEK OVERDRIVE" />
        </a>
        <button
          className="menu-button"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
        >
          MENÚ <span>{menu ? "×" : "＋"}</span>
        </button>
        <nav className={menu ? "open" : ""}>
          <a href="#eventos" onClick={() => setMenu(false)}>
            Eventos
          </a>
          <a href="#gallery" onClick={() => setMenu(false)}>
            Galería
          </a>
          <a href="#activities" onClick={() => setMenu(false)}>
            Actividades
          </a>
          <a href="#vendors" onClick={() => setMenu(false)}>
            Stands
          </a>
          <a href="#about" onClick={() => setMenu(false)}>
            About
          </a>
          <button className="nav-ticket" onClick={() => setModal("tickets")}>
            Comprar entradas <b>↗</b>
          </button>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <VideoRail />
          <div className="hero-copy">
            <img
              className="hero-logo"
              src={publicAsset("logo.png")}
              alt="GEEK OVERDRIVE"
            />
            <div className="hero-panel">
              <div className="panel-label">FALTA PARA EL PRÓXIMO EVENTO</div>
              <Countdown />
            </div>
            <div className="hero-actions">
              <button
                className="button button-danger"
                onClick={() => setModal("tickets")}
              >
                Comprar entradas <b>↗</b>
              </button>
              <button className="button button-ghost" onClick={goMap}>
                Ver mapa
              </button>
            </div>
          </div>
        </section>
        <section id="eventos" className="intro-strip" data-reveal>
          <div>
            <h1>
              La convención donde
              <br />
              <em>todo se conecta.</em>
            </h1>
            <p>
              Los mundos del anime, los videojuegos, el manga y los cómics se
              encuentran en un mismo lugar.
            </p>
          </div>
        </section>
        <section id="gallery" className="portal-section anime-opening" data-reveal>
          <div className="section-bar">
            <h2>Galería del evento</h2>
            <a href="#gallery">Reviví la experiencia ↗</a>
          </div>
          <div className="gallery-grid">
            {gallery.map(([label, image, size], index) => (
              <button
                aria-label={`Abrir imagen: ${label}`}
                className={`gallery-card ${size}`}
                key={image}
                onClick={() => setLightbox(index)}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = ((event.clientX - rect.left) / rect.width) * 100;
                  const y = ((event.clientY - rect.top) / rect.height) * 100;
                  event.currentTarget.style.setProperty("--holo-x", `${x}%`);
                  event.currentTarget.style.setProperty("--holo-y", `${y}%`);
                  event.currentTarget.style.setProperty("--holo-rotate-x", `${(50 - y) / 12}deg`);
                  event.currentTarget.style.setProperty("--holo-rotate-y", `${(x - 50) / 12}deg`);
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty("--holo-x", "50%");
                  event.currentTarget.style.setProperty("--holo-y", "50%");
                  event.currentTarget.style.setProperty("--holo-rotate-x", "0deg");
                  event.currentTarget.style.setProperty("--holo-rotate-y", "0deg");
                }}
              >
                <img
                  loading={index > 3 ? "lazy" : "eager"}
                  src={image}
                  alt={label}
                />
              </button>
            ))}
          </div>
        </section>
        <div className="stacked-section">
          <section
            id="activities"
            className="portal-section activity-panel anime-opening"
            data-reveal
          >
            <div className="section-bar">
              <h2>Todo lo que encontrarás</h2>
            </div>
            <div className="activity-grid">
              {activities.map(([, title, copy], index) => (
                <article className="activity-card" key={title}>
                  <span className="activity-mark">
                    {["i", "✦", "+", "◆", "⌁"][index % 5]}
                  </span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </section>
          <section
            id="vendors"
            className="portal-section vendor-panel"
            data-reveal
          >
            <div className="section-bar">
              <h2>Stands destacados</h2>
              <a href="#vendors">Conocé a nuestros expositores ↗</a>
            </div>
            <div className="vendor-grid">
              {vendors.map(([name, category, copy, image]) => (
                <article className="vendor-card" key={name}>
                  <img loading="lazy" src={image} alt={name} />
                  <div>
                    <p>{category}</p>
                    <h3>{name}</h3>
                    <span>{copy}</span>
                    <button onClick={() => setModal("tickets")}>
                      Ver stand ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
        <section id="about" className="about-section" data-reveal>
          <div
            className="about-image"
            style={{ backgroundImage: `url(${gallery[7][1]})` }}
          />
          <div className="about-copy">
            <div className="section-bar">
              <h2>Sobre Geek Overdrive</h2>
            </div>
            <p>
              Una convención mensual donde la comunidad geek se encuentra para
              jugar, compartir, descubrir y celebrar la cultura que nos acompaña
              desde siempre.
            </p>
            <button
              className="button button-ghost"
              onClick={() => setModal("tickets")}
            >
              Conocer más ↗
            </button>
          </div>
        </section>
        <footer className="footer">
          <div>
            <img
              src={publicAsset("logo.png")}
              alt="GEEK OVERDRIVE"
              className="footer-logo"
            />
            <p>
              Gaming · Anime · Comics · Pop Culture
              <br />
              Una convención para toda la comunidad geek.
            </p>
          </div>
          <div className="footer-nav">
            <a href="#eventos">Home</a>
            <a href="#gallery">Galería</a>
            <a href="#activities">Actividades</a>
            <a href="#vendors">Stands</a>
            <a href="#about">About</a>
            <button onClick={goMap}>Mapa del evento</button>
          </div>
          <div className="socials">
            <span>Seguinos en:</span>
            {["Instagram", "YouTube", "TikTok", "Facebook"].map((social) => (
              <button key={social} onClick={() => setModal("social")}>
                {social}
              </button>
            ))}
          </div>
          <small>© 2026 GEEK OVERDRIVE / PROYECTO DE DEMOSTRACIÓN · Powered by <a className="powered-by" href="https://paleoware.com" target="_blank" rel="noreferrer">Paleoware</a></small>
        </footer>
      </main>
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}>
              ×
            </button>
            <h2>
              {modal === "tickets"
                ? "Todavía no abrimos la boletería."
                : "Todavía no estamos online."}
            </h2>
            <p>
              {modal === "tickets"
                ? "Próximamente. Esta es una página de demostración de GEEK OVERDRIVE."
                : "Esta red social todavía no está disponible. GEEK OVERDRIVE es actualmente un proyecto de demostración."}
            </p>
            <button
              className="button button-primary"
              onClick={() => setModal(null)}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={gallery[lightbox][1]} alt={gallery[lightbox][0]} />
        </div>
      )}
    </div>
  );
}
