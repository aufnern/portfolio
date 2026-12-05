import { lazy, Suspense, useEffect, useRef, useState } from "react";

const WarpFieldBackground = lazy(() =>
  import("@designcodeio/threeui/components/WarpFieldBackground").then((module) => ({
    default: module.WarpFieldBackground,
  })),
);
const AtTheHorizon = lazy(() =>
  import("@designcodeio/threeui/components/AtTheHorizon").then((module) => ({
    default: module.AtTheHorizon,
  })),
);
const EmberStorm = lazy(() =>
  import("@designcodeio/threeui/components/EmberStorm").then((module) => ({
    default: module.EmberStorm,
  })),
);
const LiquidFormBackground = lazy(() =>
  import("@designcodeio/threeui/components/LiquidFormBackground").then((module) => ({
    default: module.LiquidFormBackground,
  })),
);
const OrbitalSphereBackground = lazy(() =>
  import("@designcodeio/threeui/components/OrbitalSphereBackground").then((module) => ({
    default: module.OrbitalSphereBackground,
  })),
);

const PROJECTS = [
  {
    title: "Transmute",
    scene: "liquid",
    links: [
      { label: "Live", href: "https://transmute-everything.netlify.app" },
      { label: "Code", href: "https://github.com/noauf/Transmute" },
    ],
    body: "A universal file converter that runs entirely on your machine — 70+ formats across images, documents, audio, video, and data, with no uploads and no server. Ships as both a web app and a CLI.",
    tags: ["TypeScript", "Go", "Web", "CLI"],
  },
  {
    title: "Typist",
    scene: "orbit",
    links: [{ label: "Code", href: "https://github.com/noauf/typist" }],
    body: "A local writing environment for Typst, built as a desktop app with Electron and Vite. Includes unit and end-to-end tests and packaged macOS releases.",
    tags: ["TypeScript", "Electron", "Vite"],
  },
  {
    title: "Firefly Aerospace Landing Page",
    scene: "ember",
    links: [{ label: "Code", href: "https://github.com/noauf/FireFlyLandingPage" }],
    body: "A multi-page marketing site for Firefly Aerospace's rockets, with a launch cost calculator, dark mode, and a responsive layout — built with plain HTML, CSS, and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

const TIMELINE = [
  {
    when: "2023 — present",
    title: "HTL Spengergasse",
    org: "Higher technical secondary school, Vienna",
    body: "Information technology, with a focus on software development.",
  },
  {
    when: "2025",
    title: "Intern — PWA development",
    org: "fms/Austrosoft",
    body: "Developed a Progressive Web App as part of a second internship at the company.",
  },
  {
    when: "August 2024",
    title: "Intern",
    org: "fms/Austrosoft",
    body: "Supported a team on various projects, including research work and database administration.",
  },
  {
    when: "2019 — 2023",
    title: "NMS Baden",
    org: "Secondary school",
    body: "General secondary education.",
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function useInView(margin = "120px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: margin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [margin]);

  return [ref, visible];
}

function SceneFrame({ className = "", label, eager = false, children }) {
  const [ref, visible] = useInView();

  return (
    <div ref={ref} className={`scene-frame ${className}`.trim()}>
      {eager || visible ? children : <div className="scene-fallback" aria-hidden="true" />}
      {label ? <p className="scene-label">{label}</p> : null}
    </div>
  );
}

function ProjectScene({ scene }) {
  if (scene === "liquid") {
    return (
      <LiquidFormBackground
        speed={0.7}
        morph={1.15}
        metal={1.1}
        camera={5.2}
        tintHue={265}
        tintAmount={0.18}
      />
    );
  }

  if (scene === "orbit") {
    return (
      <OrbitalSphereBackground
        speed={0.85}
        scale={1.05}
        particleOpacity={0.9}
        orbitOpacity={0.32}
        hue={210}
      />
    );
  }

  return <EmberStorm brightness={1.05} saturation={1.1} />;
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {!reducedMotion ? (
        <div className="universe" aria-hidden="true">
          <Suspense fallback={null}>
            <WarpFieldBackground
              speed={7}
              streakOpacity={0.42}
              tileOpacity={0.55}
              fov={68}
              brightness={0.72}
              hue={212}
              saturation={1.15}
            />
          </Suspense>
        </div>
      ) : (
        <div className="universe universe-static" aria-hidden="true" />
      )}
      <div className="atmosphere" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top">
          Noah Aufner
        </a>
        <nav aria-label="Primary">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="meta">Baden, Austria</p>
            <h1>Noah Aufner</h1>
            <p className="role">HTL Spengergasse Student</p>
            <p className="lede">
              I'm an IT student at HTL Spengergasse in Vienna. I like building things
              with computers — programming and working with AI.
            </p>
            <p className="actions">
              <a className="button button-solid" href="mailto:noah.aufner@gmail.com">
                Get in touch
              </a>
              <a className="button" href="/resume.pdf">
                Resume
              </a>
            </p>
          </div>

          <figure className="hero-portal">
            <SceneFrame className="hero-scene" eager label="ThreeUI · At the Horizon, We Meet">
              {!reducedMotion ? (
                <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
                  <AtTheHorizon />
                </Suspense>
              ) : (
                <div className="scene-fallback" />
              )}
            </SceneFrame>
          </figure>
        </section>

        <section id="about">
          <p className="kicker">01</p>
          <h2>About</h2>
          <div className="about-grid">
            <div className="glass about-copy">
              <p>
                I'm a student at HTL Spengergasse, a technical secondary school in
                Vienna focused on information technology. I got into computers through
                programming, and I enjoy figuring out how things work under the hood.
              </p>
              <p>
                I interned twice at fms/Austrosoft. In summer 2024 I worked on research
                tasks and database administration. I later returned to help develop a
                Progressive Web App. Both internships showed me how much structure and
                efficiency matter in a professional environment.
              </p>
              <p>
                I'm looking for internships and projects where I can keep learning and
                work on something real.
              </p>
            </div>

            <ol className="timeline">
              {TIMELINE.map((item) => (
                <li key={item.when + item.title}>
                  <span className="when">{item.when}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <span className="org">{item.org}</span>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects">
          <p className="kicker">02</p>
          <h2>Projects</h2>
          <div className="project-grid">
            {PROJECTS.map((project) => (
              <article className="card" key={project.title}>
                <SceneFrame className="card-scene" label={`ThreeUI · ${project.title}`}>
                  {!reducedMotion ? (
                    <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
                      <ProjectScene scene={project.scene} />
                    </Suspense>
                  ) : (
                    <div className="scene-fallback" />
                  )}
                </SceneFrame>
                <header>
                  <h3>{project.title}</h3>
                  <p className="links">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                      </a>
                    ))}
                  </p>
                </header>
                <p>{project.body}</p>
                <p className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <p className="kicker">03</p>
          <h2>Skills</h2>
          <div className="skill-grid">
            <div className="glass">
              <h3>Tech</h3>
              <ul>
                <li>TypeScript</li>
                <li>Go</li>
                <li>HTML/CSS</li>
                <li>PWA</li>
                <li>AI</li>
                <li>Electron</li>
                <li>Linux</li>
                <li>Windows</li>
                <li>macOS</li>
              </ul>
            </div>
            <div className="glass">
              <h3>Languages</h3>
              <ul>
                <li>German (native)</li>
                <li>English (fluent)</li>
              </ul>
            </div>
            <div className="glass">
              <h3>Interests</h3>
              <ul>
                <li>Programming</li>
                <li>AI</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="contact">
          <p className="kicker">04</p>
          <h2>Contact</h2>
          <div className="glass contact-panel">
            <p>
              The fastest way to reach me is email. I'm open to internships,
              freelance work, and collaborating on side projects.
            </p>
            <p className="contact-links">
              <a href="https://github.com/noauf" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="mailto:noah.aufner@gmail.com">Email</a>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Noah Aufner</p>
        <p className="credit">
          Live scenes from{" "}
          <a href="https://github.com/MengTo/threeui" target="_blank" rel="noreferrer">
            ThreeUI Community
          </a>
        </p>
      </footer>
    </>
  );
}
