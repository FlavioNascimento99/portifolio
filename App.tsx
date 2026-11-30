import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { EXPERIENCES, GITHUB_LINKS, PROJECTS, SKILLS } from './constants';
import { asciiMotionConfig } from './lib/ascii-motion';
import { createAsciiEngine } from './ascii-reference/ascii-engine.mjs';
import { type ChapterKey } from './lib/ascii-scenes';
import type { Project } from './types';
import { ProjectCaseStudyModal } from './components/common/ProjectCaseStudyModal';
import { ABOUT_COPY, EXPERIENCE_COPY, SKILL_CATEGORY_COPY, UI_COPY, localizeProject, type Locale } from './lib/translations';
import './index.css';

const chapters: { id: ChapterKey; label: string; title: string; note: string }[] = [
  { id: 'home', label: 'home', title: 'Software,\nwith purpose.', note: 'Desenvolvedor de software fullstack.' },
  { id: 'about', label: 'about', title: 'Curiosity\nbecame craft.', note: 'Uma trajetória construída em torno de problemas reais e aprendizado contínuo.' },
  { id: 'engineering', label: 'engineering', title: 'Beneath\nthe surface.', note: 'Arquitetura, backend e sistemas que sustentam experiências.' },
  { id: 'projects', label: 'projects', title: 'Selected\nwork.', note: 'Projetos, decisões e sistemas feitos para resolver necessidades concretas.' },
  { id: 'contact', label: 'contact', title: 'After\nhours.', note: 'Sempre aberto a boas conversas sobre software e o que ainda podemos construir.' },
];

type ExperienceLocation = { chapter: ChapterKey; context: string | null };

type SceneKey = 'torus' | 'arch' | 'server' | 'architecture' | 'network' | 'coffee' | 'thinkpad';
type AsciiEngine = ReturnType<typeof createAsciiEngine>;
const chapterScenes: Record<ChapterKey, SceneKey> = {
  home: 'thinkpad',
  about: 'arch',
  engineering: 'architecture',
  projects: 'network',
  contact: 'coffee',
};
const coffeeReferences = EXPERIENCES.find(experience => experience.company === 'Freelancer')?.techStack.slice(0, 6) ?? [];

function getInitialLocale(): Locale {
  try {
    return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function AsciiCanvas({ scene, paused, reducedMotion }: { scene: SceneKey; paused: boolean; reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<AsciiEngine | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const renderer = createAsciiEngine(canvas, {
        initialScene: scene,
        speed: asciiMotionConfig.speedMultiplier,
        scale: 0.85,
        glyph: 6,
        ambient: 0.28,
        transitionSeconds: asciiMotionConfig.sceneTransitionMs / 1000,
      });
      rendererRef.current = renderer;
      return () => {
        renderer.dispose();
        rendererRef.current = null;
      };
    } catch (error) {
      console.error('Falha ao iniciar o palco ASCII:', error);
    }
  }, []);

  useEffect(() => {
    if (scene === 'thinkpad' || scene === 'arch') {
      const root = canvasRef.current?.closest<HTMLElement>('.application-shell');
      const about = root?.querySelector<HTMLElement>('#about');
      if (root && about) {
        const rootRect = root.getBoundingClientRect();
        const aboutTop = root.scrollTop + about.getBoundingClientRect().top - rootRect.top;
        const headerHeight = root.querySelector('.identity')?.getBoundingClientRect().height ?? 0;
        const start = Math.max(0, aboutTop - root.clientHeight);
        const end = Math.max(start + 1, aboutTop - headerHeight);
        if (root.scrollTop > start && root.scrollTop < end) return;
      }
    }
    rendererRef.current?.setScene(scene);
  }, [scene, reducedMotion]);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.application-shell');
    const about = root?.querySelector<HTMLElement>('#about');
    if (!root || !about) return;
    let frame = 0;
    let transitionActive = false;
    const updateTransition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rootRect = root.getBoundingClientRect();
        const aboutTop = root.scrollTop + about.getBoundingClientRect().top - rootRect.top;
        const headerHeight = root.querySelector('.identity')?.getBoundingClientRect().height ?? 0;
        const start = Math.max(0, aboutTop - root.clientHeight);
        const end = Math.max(start + 1, aboutTop - headerHeight);
        const progress = Math.max(0, Math.min(1, (root.scrollTop - start) / (end - start)));
        const stage = root.querySelector<HTMLElement>('.main-stage');
        const homeLeading = root.querySelector<HTMLElement>('.home-leading');
        const artShare = 48 + (36 - 48) * progress;
        const editorialShare = 25 + (64 - 25) * progress;
        if (stage) stage.style.gridTemplateColumns = `minmax(0, ${27 * (1 - progress)}fr) minmax(0, ${artShare}fr) minmax(0, ${editorialShare}fr)`;
        if (homeLeading) homeLeading.style.opacity = String(1 - progress);
        if (root.scrollTop <= start) {
          if (transitionActive) rendererRef.current?.setSceneProgress('thinkpad', 'arch', 0);
          transitionActive = false;
          return;
        }
        if (root.scrollTop <= end) {
          transitionActive = true;
          rendererRef.current?.setSceneProgress('thinkpad', 'arch', progress);
          return;
        }
        if (transitionActive) rendererRef.current?.setSceneProgress('thinkpad', 'arch', 1);
        transitionActive = false;
      });
    };
    root.addEventListener('scroll', updateTransition, { passive: true });
    updateTransition();
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('scroll', updateTransition);
    };
  }, []);
  useEffect(() => {
    if (paused || reducedMotion) rendererRef.current?.pause();
    else rendererRef.current?.play();
  }, [paused, reducedMotion]);
  return <canvas ref={canvasRef} className="ascii-canvas" data-scene={scene} aria-hidden="true" />;
}

export default function App() {
  const [location, setLocation] = useState<ExperienceLocation>({ chapter: 'home', context: null });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef(location);
  const pendingNavCorrectionRef = useRef<number | undefined>(undefined);
  const chapter = chapters.find(item => item.id === location.chapter) ?? chapters[0];
  const selectedScene = useMemo(() => chapterScenes[location.chapter], [location.chapter]);
  const activeIndex = chapters.findIndex(item => item.id === location.chapter);
  const copy = UI_COPY[locale];

  useEffect(() => { locationRef.current = location; }, [location]);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.pageTitle;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = copy.pageDescription;
    try { window.localStorage.setItem('portfolio-language', locale); } catch { /* Language still works for this visit. */ }
  }, [copy.pageDescription, copy.pageTitle, locale]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const go = useCallback((id: ChapterKey, behavior: ScrollBehavior = reducedMotion ? 'instant' : 'smooth', correctAfterLayout = false) => {
    window.clearTimeout(pendingNavCorrectionRef.current);
    pendingNavCorrectionRef.current = undefined;
    const root = shellRef.current;
    if (id === 'home' && root) {
      root.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id === 'home' ? 'home-panel' : id);
    if (!root || !target) return;
    const headerHeight = root.querySelector('.identity')?.getBoundingClientRect().height ?? 0;
    const top = root.scrollTop + target.getBoundingClientRect().top - root.getBoundingClientRect().top - headerHeight;
    root.scrollTo({ top: Math.max(0, top), behavior });
    if (correctAfterLayout && id !== 'home') {
      const delay = reducedMotion ? 50 : asciiMotionConfig.layoutTransitionMs + 100;
      pendingNavCorrectionRef.current = window.setTimeout(() => {
        pendingNavCorrectionRef.current = undefined;
        const currentRoot = shellRef.current;
        const currentTarget = document.getElementById(id);
        if (!currentRoot || !currentTarget) return;
        const currentHeaderHeight = currentRoot.querySelector('.identity')?.getBoundingClientRect().height ?? 0;
        const adjustedTop = currentRoot.scrollTop + currentTarget.getBoundingClientRect().top - currentRoot.getBoundingClientRect().top - currentHeaderHeight;
        currentRoot.scrollTo({ top: Math.max(0, adjustedTop), behavior: reducedMotion ? 'instant' : 'smooth' });
      }, delay);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const root = shellRef.current;
    if (!root) return;
    const cancelCorrection = () => {
      window.clearTimeout(pendingNavCorrectionRef.current);
      pendingNavCorrectionRef.current = undefined;
    };
    root.addEventListener('wheel', cancelCorrection, { passive: true });
    root.addEventListener('touchstart', cancelCorrection, { passive: true });
    root.addEventListener('pointerdown', cancelCorrection, { passive: true });
    return () => {
      cancelCorrection();
      root.removeEventListener('wheel', cancelCorrection);
      root.removeEventListener('touchstart', cancelCorrection);
      root.removeEventListener('pointerdown', cancelCorrection);
    };
  }, []);

  useEffect(() => {
    const root = shellRef.current;
    if (!root) return;
    const environment = root.querySelector<HTMLElement>('#about');
    if (!environment || !('IntersectionObserver' in window)) {
      environment?.classList.add('is-visible');
      return;
    }
    root.classList.add('has-environment-reveal');
    const revealObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        environment.classList.add('is-visible');
        revealObserver.disconnect();
      }
    }, { root, rootMargin: '0px 0px -14% 0px', threshold: 0.04 });
    revealObserver.observe(environment);
    return () => {
      revealObserver.disconnect();
      root.classList.remove('has-environment-reveal');
    };
  }, []);

  useEffect(() => {
    const root = shellRef.current;
    if (!root) return;
    const macroElements = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    const contextElements = Array.from(document.querySelectorAll<HTMLElement>('[data-scene-context]'));
    const macroVisible = new Map<Element, boolean>();
    const contextVisible = new Map<Element, boolean>();
    let activeContext = locationRef.current.context;
    let pendingContext: string | null = null;
    let pendingContextReady = false;
    let contextTimer: number | undefined;
    const selectNearest = (elements: HTMLElement[], visible: Map<Element, boolean>, center: number) => {
      let selected: HTMLElement | null = null;
      let distance = Infinity;
      for (const element of elements) {
        if (!visible.get(element)) continue;
        const rect = element.getBoundingClientRect();
        const next = Math.abs((rect.top + rect.bottom) / 2 - center);
        if (next < distance) { selected = element; distance = next; }
      }
      return selected;
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target.matches('[data-chapter]')) macroVisible.set(entry.target, entry.isIntersecting);
        if (entry.target.matches('[data-scene-context]')) contextVisible.set(entry.target, entry.isIntersecting);
      }
      const rootRect = root.getBoundingClientRect();
      const headerBottom = root.querySelector('.identity')?.getBoundingClientRect().bottom ?? rootRect.top;
      const navigationTop = root.querySelector('.nav')?.getBoundingClientRect().top ?? rootRect.bottom;
      const center = (headerBottom + navigationTop) / 2;
      const selected = selectNearest(macroElements, macroVisible, center);
      const nextChapter = selected?.dataset.chapter as ChapterKey | undefined;
      if (!nextChapter) return;
      if (nextChapter !== 'engineering') {
        activeContext = null;
        pendingContext = null;
        pendingContextReady = false;
        window.clearTimeout(contextTimer);
        setLocation(current => current.chapter === nextChapter && current.context === null ? current : { chapter: nextChapter, context: null });
        return;
      }
      const microElements = contextElements.filter(element => element.closest('[data-chapter="engineering"]'));
      let micro = selectNearest(microElements, contextVisible, center);
      const currentMicro = microElements.find(element => element.dataset.sceneContext === activeContext && contextVisible.get(element));
      if (micro && currentMicro && micro !== currentMicro) {
        const currentRect = currentMicro.getBoundingClientRect(), nextRect = micro.getBoundingClientRect();
        const currentDistance = Math.abs((currentRect.top + currentRect.bottom) / 2 - center);
        const nextDistance = Math.abs((nextRect.top + nextRect.bottom) / 2 - center);
        const hysteresis = Math.max(24, rootRect.height * .05);
        if (nextDistance + hysteresis >= currentDistance) micro = currentMicro;
      }
      const nextContext = micro?.dataset.sceneContext ?? null;
      if (nextContext === activeContext) {
        pendingContext = null;
        pendingContextReady = false;
        window.clearTimeout(contextTimer);
        setLocation(current => current.chapter === nextChapter && current.context === nextContext ? current : { chapter: nextChapter, context: nextContext });
        return;
      }
      if (pendingContextReady && pendingContext === nextContext) return;
      pendingContext = nextContext;
      pendingContextReady = true;
      window.clearTimeout(contextTimer);
      contextTimer = window.setTimeout(() => {
        activeContext = nextContext;
        pendingContext = null;
        pendingContextReady = false;
        setLocation(current => current.chapter === nextChapter && current.context === nextContext ? current : { chapter: nextChapter, context: nextContext });
      }, 120);
    }, { root, rootMargin: '-36% 0px -36% 0px', threshold: [0, .15, .35, .65] });
    macroElements.forEach(element => observer.observe(element));
    contextElements.forEach(element => observer.observe(element));
    return () => { observer.disconnect(); window.clearTimeout(contextTimer); };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1) as ChapterKey;
    if (!chapters.some(item => item.id === hash)) return;
    const frame = requestAnimationFrame(() => go(hash, 'instant', hash !== 'home'));
    return () => cancelAnimationFrame(frame);
  }, [go]);

  useEffect(() => {
    const onPopState = () => {
      const id = window.location.hash.slice(1) as ChapterKey;
      if (chapters.some(item => item.id === id)) go(id, reducedMotion ? 'instant' : 'smooth', location.chapter === 'home' && id !== 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [go, location.chapter, reducedMotion]);

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>, id: ChapterKey) => {
    event.preventDefault();
    window.history.pushState(null, '', `#${id}`);
    go(id, reducedMotion ? 'instant' : 'smooth', location.chapter === 'home' && id !== 'home');
  };

  const setChapterA11y = (id: ChapterKey) => ({ inert: location.chapter !== id, 'aria-hidden': location.chapter !== id });
  return <div className="application-shell" ref={shellRef} style={{ '--layout-transition': `${asciiMotionConfig.layoutTransitionMs}ms`, '--layout-easing': asciiMotionConfig.transitionEasing } as CSSProperties}>
    <header className="identity">
      <a href="#home" onClick={event => onNavigate(event, 'home')} aria-label={copy.brandHome}>NASCIMENTO<span className="signal">.</span></a>
      <div className="identity-meta">
        <div className="language-toggle" role="group" aria-label={copy.languageLabel}>
          {(['en', 'pt'] as const).map(language => <button key={language} type="button" aria-pressed={locale === language} className={locale === language ? 'is-active' : ''} onClick={() => setLocale(language)}>{language}</button>)}
        </div>
        <span className="chapter-count" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / 05</span>
      </div>
    </header>

    <main className={`main-stage${location.chapter === 'home' ? ' is-home' : ''}`}>
      <div className="home-leading" data-chapter="home" {...setChapterA11y('home')}>
        <span className="eyebrow">{copy.homeEyebrow}</span>
        <h1>{copy.heroLine1}<br />{copy.heroLine2}</h1>
        <p>{copy.heroDescription}</p>
      </div>

      <section className="art-region" aria-label={copy.artLabel}>
        <AsciiCanvas scene={selectedScene} paused={paused} reducedMotion={reducedMotion} />
        {selectedScene === 'coffee' && coffeeReferences.length > 0 && <div className="scene-references" aria-hidden="true">
          {coffeeReferences.map((reference, index) => <span className="scene-reference" key={reference} style={{ '--float-delay': `${index * -0.8}s` } as CSSProperties}>{reference}</span>)}
        </div>}
        <span className="art-caption">FIG. {String(activeIndex + 1).padStart(2, '0')} · {copy.figure}</span>
        <div className="art-controls">
          <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} aria-label={paused ? copy.resume : copy.pause}>
            {paused ? copy.resume : copy.pause}
          </button>
          {reducedMotion && <span>{copy.reducedMotion}</span>}
        </div>
      </section>

      <div className="editorial-scroll">
        <section id="home-panel" className="home-aside" data-chapter="home" {...setChapterA11y('home')}>
          <span>{copy.homeAsideTitle}</span>
          <p>{copy.homeAsideLines.map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</p>
        </section>

        <section id="about" className="content-section" data-chapter="about" {...setChapterA11y('about')}>
          <div className="section-label">{copy.aboutLabel}</div>
          <div>
            <h2>{copy.aboutTitle}</h2>
            {ABOUT_COPY[locale].map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <h3>{copy.experienceTitle}</h3>
            {EXPERIENCES.map(experience => <article className="experience" key={experience.id}>
              <span>{EXPERIENCE_COPY[locale][experience.id]?.period ?? experience.period}</span>
              <div><h4>{EXPERIENCE_COPY[locale][experience.id]?.role ?? experience.role} · {experience.company}</h4><p>{EXPERIENCE_COPY[locale][experience.id]?.summary ?? experience.summary}</p></div>
            </article>)}
          </div>
        </section>

        <section id="engineering" className="content-section" data-chapter="engineering" {...setChapterA11y('engineering')}>
          <div className="section-label">{copy.engineeringLabel}</div>
          <div>
            <div className="scene-context" data-scene-context="architecture">
              <h2>{copy.engineeringTitle}</h2>
              <p>{copy.engineeringDescription}</p>
            </div>
            <div className="scene-context" data-scene-context="backend">
              {SKILLS.slice(0, 2).map(skill => <div className="skill-row" key={skill.category}><span>{SKILL_CATEGORY_COPY[locale][SKILLS.indexOf(skill)]}</span><p>{skill.items.join(' · ')}</p></div>)}
            </div>
            <div className="scene-context" data-scene-context="applications">
              {SKILLS.slice(2, 3).map(skill => <div className="skill-row" key={skill.category}><span>{SKILL_CATEGORY_COPY[locale][SKILLS.indexOf(skill)]}</span><p>{skill.items.join(' · ')}</p></div>)}
            </div>
            <div className="scene-context" data-scene-context="containers">
              {SKILLS.slice(3).map(skill => <div className="skill-row" key={skill.category}><span>{SKILL_CATEGORY_COPY[locale][SKILLS.indexOf(skill)]}</span><p>{skill.items.join(' · ')}</p></div>)}
            </div>
            <div className="scene-context" data-scene-context="infrastructure"><h3>{copy.productionTitle}</h3><p>{copy.productionDescription}</p></div>
          </div>
        </section>

        <section id="projects" className="content-section projects" data-chapter="projects" {...setChapterA11y('projects')}>
          <div className="section-label">{copy.projectsLabel}</div>
          <div className="projects-content">
            <h2>{copy.projectsTitle}</h2>
            {PROJECTS.map((sourceProject, index) => {
              const project = localizeProject(sourceProject, locale);
              return <article className="project" key={project.id}>
              <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{project.title}</h3><p>{project.description}</p><div className="tech">{project.techStack.join(' · ')}</div>
                {project.access && <span className="private">{project.access.note}</span>}
                <div className="project-links">
                  {!project.access && project.link && <a href={project.link} target="_blank" rel="noreferrer">{copy.visitProject}</a>}
                  {!project.access && GITHUB_LINKS[project.id] && <a href={GITHUB_LINKS[project.id]} target="_blank" rel="noreferrer">{copy.source}</a>}
                  {project.caseStudyPopup && <button className="project-case-open" type="button" onClick={() => setCaseStudyProject(sourceProject)}>{copy.viewCase}</button>}
                </div>
              </div>
              </article>;
            })}
          </div>
        </section>

        <section id="contact" className="content-section contact" data-chapter="contact" {...setChapterA11y('contact')}>
          <div className="section-label">{copy.contactLabel}</div>
          <div><h2>{copy.contactTitle}</h2><p>{copy.contactDescription}</p>
            <a href="mailto:contato.nascimento.dev@gmail.com">contato.nascimento.dev@gmail.com ↗</a>
            <a href="https://github.com/FlavioNascimento99" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/0xnascimento/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </section>
        <footer>© {new Date().getFullYear()} FLAVIO NASCIMENTO <span>{copy.footer}</span></footer>
      </div>
    </main>

    <nav className="nav" aria-label={copy.primaryNavigation}>
      {chapters.map(item => <a key={item.id} href={`#${item.id}`} aria-current={location.chapter === item.id ? 'page' : undefined} onClick={event => onNavigate(event, item.id)}>
        <span className="bracket" aria-hidden="true">[</span>{copy.nav[item.id]}<span className="bracket" aria-hidden="true">]</span>
      </a>)}
    </nav>

    <nav className="chapter-rail" aria-label={copy.chapterNavigation}>
      {chapters.map(item => <a key={item.id} href={`#${item.id}`} aria-label={`${copy.goTo} ${copy.nav[item.id]}`} aria-current={location.chapter === item.id ? 'step' : undefined} onClick={event => onNavigate(event, item.id)}>
        <span className="chapter-rail-line" aria-hidden="true" />
      </a>)}
    </nav>

    <ProjectCaseStudyModal project={caseStudyProject ? localizeProject(caseStudyProject, locale) : null} locale={locale} onClose={() => setCaseStudyProject(null)} />

  </div>;
}
