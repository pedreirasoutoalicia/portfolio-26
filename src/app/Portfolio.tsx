"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { content, type Lang } from "./content";
import { BackgroundPaths } from "@/components/ui/background-paths";
import aboutPhoto from "../../public/about-alicia.jpg";

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("es");

  // Render the server default ("es") first, then sync to the stored
  // preference after mount. Reading localStorage during render would cause a
  // hydration mismatch, so the setState here is intentional.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("portfolio-lang");
    } catch {}
    if (saved === "en" || saved === "es") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {}
  }, [lang]);

  const t = content[lang];

  return (
    <>
      <div className="topbar">
        <div className="brand">
          Alicia <span>Pedreira</span> Souto
        </div>
        <div className="lang-toggle">
          <button
            className={lang === "es" ? "active" : undefined}
            onClick={() => setLang("es")}
          >
            ES
          </button>
          <button
            className={lang === "en" ? "active" : undefined}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero-wrap">
        <BackgroundPaths />
        <header className="hero">
        <div className="eyebrow">
          <span>{t.eyebrow}</span>
        </div>
        <h1 className="headline">
          {t.headline.before}
          <em>{t.headline.em}</em>
          {t.headline.after}
        </h1>
        <p className="hero-sub">{t.heroSub}</p>
        <div className="hero-meta">
          {t.meta.map((m, i) => (
            <div key={i}>
              <div className="num">{m.num}</div>
              <div className="lab">{m.lab}</div>
            </div>
          ))}
        </div>
        </header>
      </div>

      {/* ABOUT */}
      <section id="about">
        <div className="sec-head">
          <span className="sec-num">01</span>
          <span className="sec-title">{t.about.title}</span>
          <span className="sec-rule" />
        </div>
        <div className="about-grid">
          <div className="about-photo-col">
            <div className="about-photo">
              <Image
                src={aboutPhoto}
                alt="Alicia Pedreira Souto"
                placeholder="blur"
                fill
                sizes="(max-width: 860px) 240px, 320px"
              />
            </div>
            <div className="about-caption">{t.about.caption}</div>
          </div>
          <div className="about-text">
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="tag-row">
              {t.about.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="sec-head">
          <span className="sec-num">02</span>
          <span className="sec-title">{t.experience.title}</span>
          <span className="sec-rule" />
        </div>
        <div className="exp-list">
          {t.experience.items.map((item, i) => (
            <div className="exp-item" key={i}>
              <div className="exp-period">{item.period}</div>
              <div>
                <div className="exp-role">{item.role}</div>
                <div className="exp-co">{item.company}</div>
                <p className="exp-desc">{item.desc}</p>
                {item.clients && (
                  <div className="exp-clients">
                    <b>{t.experience.clientsLabel}</b>
                    {item.clients}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <span className="sec-title">{t.skills.title}</span>
          <span className="sec-rule" />
        </div>
        <div className="skills-grid">
          {t.skills.items.map((skill) => (
            <div
              className={skill.progress ? "skill-card progress" : "skill-card"}
              key={skill.idx}
            >
              <div className="skill-idx">{skill.idx}</div>
              <div>
                <div className="skill-name">{skill.name}</div>
                <div className="skill-desc">{skill.desc}</div>
                {skill.progress && (
                  <div className="badge-progress">
                    <span className="dot" />
                    <span>{skill.progressLabel}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OBSESSIONS */}
      <section id="obsessions">
        <div className="sec-head">
          <span className="sec-num">04</span>
          <span className="sec-title">{t.obsessions.title}</span>
          <span className="sec-rule" />
        </div>
        <div className="obs-grid">
          {t.obsessions.items.map((obs) => (
            <div className="obs-card" key={obs.title}>
              <span className="obs-icon">{obs.icon}</span>
              <div className="obs-title">{obs.title}</div>
              <p className="obs-text">{obs.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-cta">
          <h3>{t.footer.cta}</h3>
        </div>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/alicia-pedreira-souto/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a href="mailto:hola@aliciapedreira.com">Email</a>
        </div>
        <div className="foot-note">{t.footer.note}</div>
      </footer>
    </>
  );
}
