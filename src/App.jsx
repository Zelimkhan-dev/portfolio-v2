import useReveal from "./useReveal";
import { useState, useEffect } from "react";
import { HashRouter, Routes, Route, NavLink, useParams } from "react-router-dom";

function PageWrap({ children }) {
  return <div className="page">{children}</div>;
}

/* =========================
   DATA
========================= */
const PROJECTS = [
  {
    slug: "portfolio-v1",
    title: "Portfolio V1",
    desc: "Mon premier site portfolio statique en HTML/CSS.",
    long: "Apprentissage des bases : structure propre, responsive, publication GitHub Pages.",
    images: ["/img/site.jpg"],
    tags: ["HTML", "CSS", "Responsive"],
    level: "Junior",
    type: "Projet perso",
    demo: "https://borz917.github.io/Site-Zelim/",
    code: "https://github.com/borz917/Site-Zelim",
    learnings: [
      "Structurer un site complet (header / sections / footer)",
      "Responsive (mobile-first) avec media queries",
      "Déploiement GitHub Pages + organisation du repo",
    ],
    problems: [
      "Images lourdes → compression + bons formats",
      "Menu mobile → toggle + CSS responsive",
    ],
  },
  {
    slug: "trinity-of-eyes",
    title: "Trinity Of Eyes",
    desc: "Prototype Game Design (gameplay, ennemis, progression).",
    long: "Prototype orienté gameplay et itérations. Travail sur ennemis, progression et rendu.",
    images: ["/img/TRINITY-OF-EYES.png"],
    tags: ["GameMaker", "Design", "Itérations"],
    level: "Créatif",
    type: "Horreur",
    demo: "https://borz917.github.io/Site-Zelim/leprojetGD.html",
    code: "https://github.com/borz917/Site-Zelim/blob/main/leprojetGD.html",
    learnings: [
      "Construire une boucle de gameplay (joueur → ennemis → progression)",
      "Itérer rapidement : tester → corriger → améliorer",
      "Standardiser les tailles de sprites (lisibilité)",
    ],
    problems: [
      "Sprites trop grands → standardiser en 32/48px",
      "Collisions/récupération → ajuster masques et events",
    ],
  },
];

/* =========================
   SEO: META (SPA)
========================= */
function usePageMeta(title, description) {
  document.title = title;

  const tag = document.querySelector('meta[name="description"]');
  if (tag && description) tag.setAttribute("content", description);
}

/* =========================
   UI: HEADER
========================= */
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <img
            src="/img/logo.png"
            alt="Logo"
            style={{ width: 42, height: 42, borderRadius: 14, objectFit: "cover" }}
          />
          <div>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Zelimkhan Mataev</div>
            <div style={{ fontSize: 12, opacity: 0.6 }}>Portfolio v2</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Accueil
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            À propos
          </NavLink>

          <NavLink to="/parcours" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Parcours
          </NavLink>

          <NavLink to="/projets" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Projets
          </NavLink>

          <NavLink to="/skills" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Compétences
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Contact
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

/* =========================
   PAGE: HOME
========================= */
function Home() {
  usePageMeta(
    "Zelimkhan Mataev — Portfolio",
    "Portfolio de Zelimkhan Mataev : projets web (React, HTML/CSS), UI design et prototype Game Design. Parcours, compétences et contact."
  );

  const heroRef = useReveal();
  const gridRef = useReveal();

  return (
    <div className="container page-enter">
      <div ref={heroRef} className="card hero reveal">
        <div>
          <h1>
            Web / App / Full Stack <br />
            en construction 🚀
          </h1>
          <p>
            Je m'appelle Zelimkhan Mataev. Je construis des sites modernes et des interfaces propres.
            Je monte en compétence vers le full stack (React maintenant, Node/DB ensuite) avec des projets concrets
            et un code organisé.
          </p>

          <div className="actions">
            <a className="btn btn-primary" href="#/projets">Voir mes projets</a>
            <a className="btn" href="#/contact">Me contacter</a>

            <a
              className="btn"
              href="/cv/CV_Zelimkhan_Mataev_Developpeur_Web.pdf"
              target="_blank"
              rel="noreferrer"
            >
              📄 Télécharger CV
            </a>

          </div>

          <div className="pills">
            <span className="pill">React + Vite</span>
            <span className="pill">HTML/CSS</span>
            <span className="pill">Responsive</span>
            <span className="pill">GitHub</span>
            <span className="pill">Game Design</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="stat" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <img
              src="/img/photo-de-profil.png"
              alt="Photo"
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                objectFit: "cover",
                border: "1px solid rgba(255,255,255,.12)",
              }}
            />
            <div>
              <b style={{ marginBottom: 2 }}>Zelimkhan</b>
              <span>Web designer junior • futur full stack</span>
            </div>
          </div>

          <div className="stat">
            <b>Focus</b>
            <span>Front moderne + base full stack</span>
          </div>
          <div className="stat">
            <b>Stack</b>
            <span>React • JS • bientôt Node/Express • DB</span>
          </div>
          <div className="stat">
            <b>Objectif</b>
            <span>Portfolio pro + projets concrets</span>
          </div>
        </div>
      </div>

      <h2 className="section-title">Projets en avant</h2>

      <div ref={gridRef} className="grid reveal-soft">
        <div className="project">
          <h3>Portfolio v2 (React)</h3>
          <p>Refonte du portfolio en React + routing + design premium.</p>
          <div className="tags">
            <span className="tag">React</span>
            <span className="tag">Vite</span>
            <span className="tag">UI</span>
          </div>
        </div>

        <div className="project">
          <h3>Trinity of Eyes</h3>
          <p>Prototype Game Design : gameplay, ennemis, progression, maps.</p>
          <div className="tags">
            <span className="tag">GameMaker</span>
            <span className="tag">Design</span>
            <span className="tag">Iter</span>
          </div>
        </div>

        <div className="project">
          <h3>Contact + Backend (à venir)</h3>
          <p>Formulaire relié à une API Node + stockage DB (messages).</p>
          <div className="tags">
            <span className="tag">Node</span>
            <span className="tag">API</span>
            <span className="tag">DB</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE: PARCOURS
========================= */
function Parcours() {
  usePageMeta(
    "Parcours — Zelimkhan Mataev",
    "Parcours de Zelimkhan Mataev : formation Numérik’up, apprentissage HTML/CSS, et projets personnels."
  );

  const [open, setOpen] = useState("debut");

  const Item = ({ id, title, children }) => {
    const isOpen = open === id;
    return (
      <div className="card reveal-soft is-visible" style={{ padding: 0, overflow: "hidden" }}>
        <button
          onClick={() => setOpen(isOpen ? "" : id)}
          className="acc-btn"
          type="button"
          aria-expanded={isOpen}
        >
          <span>{title}</span>
          <span className="acc-icon">{isOpen ? "–" : "+"}</span>
        </button>
        {isOpen && <div className="acc-body">{children}</div>}
      </div>
    );
  };

  return (
    <div className="container page-enter">
      <h1 className="section-title">Parcours</h1>

      <div style={{ display: "grid", gap: 12 }}>
        <Item id="debut" title="Début de formation">
          <p style={{ color: "var(--muted)", marginTop: 0 }}>
            <b>Numérik’up – Évry-Courcouronnes</b> : découverte du web et des bases de création de sites.
          </p>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>Comprendre la structure d’un site (pages, sections, navigation)</li>
            <li>Organiser proprement un projet</li>
            <li>Premiers exercices et mini-projets</li>
          </ul>
        </Item>

        <Item id="htmlcss" title="Apprentissage HTML/CSS">
          <ul style={{ marginTop: 0, paddingLeft: 18 }}>
            <li>HTML : structure, sections, accessibilité de base</li>
            <li>CSS : flex/grid, cards, typographie</li>
            <li>Responsive : mobile / tablette / desktop</li>
            <li>Déploiement : GitHub Pages</li>
          </ul>

          <div className="actions" style={{ marginTop: 14 }}>
            <a
              className="btn btn-primary"
              href="https://borz917.github.io/Site-Zelim/leprojetWD.html"
              target="_blank"
              rel="noreferrer"
            >
              Voir le projet Web
            </a>
            <a
              className="btn"
              href="https://borz917.github.io/Site-Zelim/cour.html"
              target="_blank"
              rel="noreferrer"
            >
              Voir mes cours
            </a>
          </div>
        </Item>

        <Item id="projets" title="Projets personnels">
          <p style={{ color: "var(--muted)", marginTop: 0 }}>
            Je développe des projets pour progresser : portfolio, pages web, et conception de jeu.
          </p>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li><b>TRINITY OF EYES</b> : gameplay, ennemis, progression, maps</li>
            <li>Création de sprites / tests de level design</li>
            <li>Amélioration continue : corrections, itérations, rendu plus propre</li>
          </ul>

          <div className="actions" style={{ marginTop: 14 }}>
            <a
              className="btn btn-primary"
              href="https://borz917.github.io/Site-Zelim/leprojetGD.html"
              target="_blank"
              rel="noreferrer"
            >
              Voir le projet Game Design
            </a>
          </div>
        </Item>
      </div>
    </div>
  );
}

/* =========================
   PAGE: PROJETS
========================= */
function Projets() {
  usePageMeta(
    "Projets — Zelimkhan Mataev",
    "Mes projets : Portfolio HTML/CSS, Trinity Of Eyes (Game Design) et évolutions React."
  );

  const listRef = useReveal();

  return (
    <div className="container page-enter">
      <h1 className="section-title">Mes Projets</h1>

      <div ref={listRef} className="grid reveal-soft stagger">
        {PROJECTS.map((p) => (
          <div key={p.slug} className="project card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <div className="tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="actions">
              <a className="btn btn-primary" href={`#/projets/${p.slug}`}>Voir détails</a>
              <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Démo ↗</a>
              <a className="btn" href={p.code} target="_blank" rel="noreferrer">Code</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================
   PAGE: PROJECT DETAIL
========================= */
function ProjetDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (project) {
      usePageMeta(
        `${project.title} — Zelimkhan Mataev`,
        `${project.desc} — Détails, technologies, apprentissages et solutions.`
      );
    } else {
      usePageMeta("Projet introuvable — Zelimkhan Mataev", "Le projet demandé est introuvable.");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!project) {
    return (
      <div className="container page-enter">
        <div className="card" style={{ padding: 22 }}>
          <h1 style={{ marginTop: 0 }}>Projet introuvable</h1>
          <p style={{ color: "var(--muted)" }}>Retourne à la page projets.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#/projets">← Projets</a>
          </div>
        </div>
      </div>
    );
  }

  const cover = project.images?.[0];

  return (
    <div className="container page-enter">
      <div className="card" style={{ padding: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div>
            <h1 style={{ marginTop: 0, marginBottom: 6 }}>{project.title}</h1>
            <p style={{ color: "var(--muted)", marginTop: 0 }}>{project.desc}</p>
          </div>

          <div className="actions">
            <a className="btn" href="#/projets">← Projets</a>
            <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer">Démo ↗</a>
            <a className="btn" href={project.code} target="_blank" rel="noreferrer">Code</a>
          </div>
        </div>

        <div className="proj-hero" style={{ marginTop: 18 }}>
          <div>
            {cover ? (
              <img
                className="proj-shot"
                src={cover}
                alt={project.title}
                onClick={() => setLightbox(cover)}
                style={{ cursor: "zoom-in" }}
              />
            ) : (
              <div className="proj-shot" style={{ padding: 22, color: "var(--muted)" }}>
                Ajoute des images dans <b>public/img</b> puis mets-les dans <b>PROJECTS.images</b>.
              </div>
            )}

            {project.images && project.images.length > 1 && (
              <div className="project-gallery" style={{ marginTop: 14 }}>
                {project.images.slice(1).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${project.title} ${i + 2}`}
                    onClick={() => setLightbox(img)}
                    style={{ cursor: "zoom-in" }}
                  />
                ))}
              </div>
            )}

            <div className="proj-box" style={{ marginTop: 14 }}>
              <h3>À propos</h3>
              <p style={{ margin: 0 }}>{project.long}</p>
            </div>
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            <div className="proj-box">
              <h3>Technos</h3>
              <div className="tags">
                {project.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="kpi">
              <div className="proj-box">
                <b>Niveau</b>
                <span>{project.level || "Junior+"}</span>
              </div>
              <div className="proj-box">
                <b>Type</b>
                <span>{project.type || "Projet perso"}</span>
              </div>
            </div>

            {project.learnings?.length > 0 && (
              <div className="proj-box">
                <h3>Ce que j’ai appris</h3>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {project.learnings.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
            )}

            {project.problems?.length > 0 && (
              <div className="proj-box">
                <h3>Problèmes & solutions</h3>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {project.problems.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="button" tabIndex={0}>
          <img src={lightbox} alt="Aperçu" />
        </div>
      )}
    </div>
  );
}

/* =========================
   PAGE: CONTACT
========================= */
function Contact() {
  usePageMeta(
    "Contact — Zelimkhan Mataev",
    "Contacte Zelimkhan Mataev via le formulaire (Formspree) ou par email."
  );

  const formRef = useReveal();
  const [sending, setSending] = useState(false);

  const [toast, setToast] = useState({ show: false, msg: "", type: "ok" });
  function showToast(msg, type = "ok") {
    setToast({ show: true, msg, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ show: false, msg: "", type }), 3200);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;

    try {
      const res = await fetch("https://formspree.io/f/xzdarvdb", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (res.ok) {
        form.reset();
        showToast("✅ Message envoyé ! Je te réponds dès que possible.", "ok");
      } else {
        showToast("❌ Erreur : message non envoyé. Réessaie.", "err");
      }
    } catch {
      showToast("❌ Erreur réseau. Vérifie ta connexion.", "err");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="container page-enter">
      <h1 className="section-title">Contact</h1>

      {toast.show && (
        <div className={`toast ${toast.type === "err" ? "toast--err" : "toast--ok"}`}>
          {toast.msg}
        </div>
      )}

      <div ref={formRef} className="contact-grid reveal-soft">
        <div className="card" style={{ padding: 22 }}>
          <p style={{ color: "var(--muted)", marginTop: 0 }}>
            Envoie-moi un message (réponse par e-mail).
          </p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-row">
              <input required name="name" placeholder="Nom" />
              <input required type="email" name="email" placeholder="Email" />
            </div>

            <textarea required name="message" placeholder="Ton message..." />

            <input type="text" name="_gotcha" style={{ display: "none" }} tabIndex="-1" autoComplete="off" />
            <input type="hidden" name="_subject" value="Nouveau message — Portfolio Zelimkhan" />
            <input type="hidden" name="_template" value="table" />

            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? "Envoi..." : "Envoyer"}
            </button>
          </form>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Coordonnées</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Tu peux aussi me contacter via ces liens.
          </p>

          <div className="contact-info">
            <a className="contact-link" href="mailto:z.mataev@outlook.fr">
              <b>Email</b>
              <span>z.mataev@outlook.fr</span>
            </a>

            <a className="contact-link" href="https://github.com/borz917" target="_blank" rel="noreferrer">
              <b>GitHub</b>
              <span>github.com/borz917</span>
            </a>

            <a className="contact-link" href="https://borz917.github.io/Site-Zelim/" target="_blank" rel="noreferrer">
              <b>Portfolio V1</b>
              <span>Voir le site</span>
            </a>
          </div>

          <div className="proj-box" style={{ marginTop: 14 }}>
            <b>Disponibilité</b>
            <span style={{ display: "block", marginTop: 4, color: "var(--muted)" }}>
              Ouvert aux opportunités (stage / alternance / junior).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE: SKILLS
========================= */
function Skills() {
  usePageMeta(
    "Compétences — Zelimkhan Mataev",
    "Compétences web : HTML, CSS, JavaScript, React, GitHub, UI/Design. Outils et langues."
  );

  const ref = useReveal();

  const skills = [
    { name: "HTML", level: 70 },
    { name: "CSS", level: 60 },
    { name: "JavaScript", level: 35 },
    { name: "React", level: 65 },
    { name: "GitHub / Pages", level: 50 },
    { name: "UI / Design", level: 65 },
  ];

  const tools = ["Canva", "PowerPoint", "Excel", "Word", "VS Code", "GitHub"];
  const langs = [
    { name: "Français", level: "Courant" },
    { name: "Anglais", level: "Intermédiaire" },
    { name: "Espagnol", level: "Intermédiaire" },
  ];

  return (
    <div className="container page-enter">
      <h1 className="section-title">Compétences</h1>

      <div ref={ref} className="grid reveal-soft">
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Tech</h2>
          <p style={{ color: "var(--muted)", marginTop: 6 }}>
            Mes compétences actuelles (en progression continue).
          </p>

          <div className="skills-list">
            {skills.map((s) => (
              <div className="skill" key={s.name}>
                <div className="skill-top">
                  <b>{s.name}</b>
                  <span>{s.level}%</span>
                </div>
                <div className="skill-bar">
                  <div className="skill-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Outils</h2>
          <p style={{ color: "var(--muted)", marginTop: 6 }}>
            Les outils que j’utilise régulièrement.
          </p>

          <div className="tags" style={{ marginTop: 10 }}>
            {tools.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>

          <div style={{ height: 14 }} />

          <h2 style={{ marginTop: 0 }}>Langues</h2>
          <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
            {langs.map((l) => (
              <div className="proj-box" key={l.name}>
                <b>{l.name}</b>
                <span style={{ display: "block", marginTop: 4, color: "var(--muted)" }}>
                  {l.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE: ABOUT
========================= */
function About() {
  usePageMeta(
    "À propos — Zelimkhan Mataev",
    "À propos de Zelimkhan Mataev : profil, objectif full stack, et timeline formation/expériences."
  );

  const ref = useReveal();

  const timeline = [
    {
      date: "2026",
      title: "Numérik’up",
      place: "Évry-Courcouronnes",
      desc: "Découverte du web, HTML/CSS, organisation de projets, publication GitHub Pages.",
    },
    {
      date: "2024 – 2025",
      title: "SSIAP 1 + SST",
      place: "Amphia",
      desc: "Formation sécurité incendie (SSIAP1) + certification SST.",
    },
    {
      date: "2024",
      title: "CDD - Gifi",
      place: "Vente / commerce",
      desc: "Expérience terrain : relation client, organisation, rythme en magasin.",
    },
    {
      date: "2022",
      title: "Stage - Gedenim",
      place: "Commerce",
      desc: "Première expérience pro : autonomie, rigueur, travail en équipe.",
    },
  ];

  return (
    <div className="container page-enter">
      <h1 className="section-title">À propos</h1>

      <div ref={ref} className="grid reveal-soft">
        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Qui je suis</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Je m’appelle <b>Zelimkhan Mataev</b>. Je construis des sites modernes et j’apprends le full stack.
            J’aime progresser avec des projets concrets, améliorer mon code, et rendre les interfaces propres.
          </p>

          <div className="about-cards">
            <div className="proj-box">
              <b>Objectif</b>
              <span style={{ display: "block", marginTop: 4, color: "var(--muted)" }}>
                Devenir développeur full stack junior (React → Node/DB).
              </span>
            </div>

            <div className="proj-box">
              <b>Points forts</b>
              <span style={{ display: "block", marginTop: 4, color: "var(--muted)" }}>
                Sérieux, discipline, progression rapide, amélioration continue.
              </span>
            </div>
          </div>

          <div className="actions" style={{ marginTop: 14 }}>
            <a className="btn btn-primary" href="#/projets">Voir mes projets</a>
            <a className="btn" href="#/contact">Me contacter</a>
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ marginTop: 0 }}>Parcours</h2>
          <p style={{ color: "var(--muted)", marginTop: 8 }}>
            Formation + expériences.
          </p>

          <div className="timeline">
            {timeline.map((t, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-top">
                    <b>{t.title}</b>
                    <span className="timeline-date">{t.date}</span>
                  </div>
                  <div className="timeline-place">{t.place}</div>
                  <div className="timeline-desc">{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================
   PAGE: LEGAL
========================= */
function Legal() {
  usePageMeta(
    "Mentions & Confidentialité — Zelimkhan Mataev",
    "Mentions légales, confidentialité, RGPD et gestion du consentement."
  );

  function resetConsent() {
    localStorage.removeItem("rgpd_ok");
    window.location.reload();
  }

  return (
    <div className="container page-enter">
      <h1 className="section-title">Mentions légales & Confidentialité</h1>

      <div className="card" style={{ padding: 22, lineHeight: 1.6 }}>
        <h2>Éditeur du site</h2>
        <p>
          Zelimkhan Mataev<br />
          Email : z.mataev@outlook.fr<br />
          Site personnel / Portfolio.
        </p>

        <h2>Hébergement</h2>
        <p>
          Site hébergé via GitHub Pages<br />
          GitHub, Inc.
        </p>

        <h2>Données personnelles</h2>
        <p>
          Les données collectées via le formulaire de contact (nom, email, message)
          sont uniquement utilisées pour répondre aux demandes.
        </p>
        <p>Les données ne sont ni revendues ni partagées avec des tiers.</p>

        <h2>Service tiers</h2>
        <p>Le formulaire de contact utilise Formspree pour la transmission des messages.</p>

        <h2>Cookies</h2>
        <p>Ce site n’utilise pas de cookies publicitaires ou de suivi.</p>

        <h2>Droits</h2>
        <p>
          Conformément au RGPD, vous pouvez demander la suppression de vos données
          en envoyant un email à : z.mataev@outlook.fr
        </p>

        <div className="proj-box" style={{ marginTop: 18 }}>
          <b>Gestion du consentement</b>
          <span style={{ display: "block", marginTop: 6, color: "var(--muted)" }}>
            Vous pouvez réinitialiser votre choix de consentement ci-dessous.
          </span>

          <button onClick={resetConsent} className="btn" style={{ marginTop: 10 }}>
            Réinitialiser le consentement
          </button>
        </div>

        <div className="proj-box" style={{ marginTop: 14 }}>
          <b>Dernière mise à jour</b>
          <span style={{ display: "block", marginTop: 4, color: "var(--muted)" }}>
            {new Date().toLocaleDateString("fr-FR")}
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================
   RGPD BANNER
========================= */
function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ok = localStorage.getItem("rgpd_ok");
    if (!ok) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem("rgpd_ok", "1");
    setVisible(false);
  }

  function refuse() {
    localStorage.setItem("rgpd_ok", "0");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="rgpd">
      <div className="rgpd-inner">
        <div className="rgpd-text">
          <b>Confidentialité</b>
          <span>
            Ce site n’utilise pas de cookies publicitaires. Le formulaire de contact passe par Formspree.{" "}
            <a className="rgpd-link" href="#/legal">Mentions & Confidentialité</a>
          </span>
        </div>

        <div className="rgpd-actions">
          <button className="btn rgpd-btn" type="button" onClick={refuse}>
            Refuser
          </button>
          <button className="btn btn-primary rgpd-btn" type="button" onClick={accept}>
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================
   FOOTER + APP
========================= */
function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} — Portfolio Zelimkhan Mataev
      <div style={{ marginTop: 6 }}>
        <a href="#/legal" className="footer-link">Mentions & Confidentialité</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<PageWrap><Home /></PageWrap>} />
        <Route path="/about" element={<PageWrap><About /></PageWrap>} />
        <Route path="/parcours" element={<PageWrap><Parcours /></PageWrap>} />
        <Route path="/projets" element={<PageWrap><Projets /></PageWrap>} />
        <Route path="/skills" element={<PageWrap><Skills /></PageWrap>} />
        <Route path="/projets/:slug" element={<PageWrap><ProjetDetail /></PageWrap>} />
        <Route path="/contact" element={<PageWrap><Contact /></PageWrap>} />
        <Route path="/legal" element={<PageWrap><Legal /></PageWrap>} />
      </Routes>
      <CookieBanner />
      <Footer />
    </HashRouter>
  );
}
