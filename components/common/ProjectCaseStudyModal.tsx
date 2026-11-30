import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Project } from '../../types';
import { UI_COPY, type Locale } from '../../lib/translations';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  locale: Locale;
  onClose: () => void;
}

export function ProjectCaseStudyModal({ project, locale, onClose }: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);
  const [isClosing, setIsClosing] = useState(false);
  const reduceMotion = useReducedMotion();
  const caseStudy = project?.caseStudyPopup;
  const copy = UI_COPY[locale];
  const caseSections = [
    { key: 'problem', index: '01', title: copy.modal.sections[0] },
    { key: 'idea', index: '02', title: copy.modal.sections[1] },
    { key: 'solution', index: '03', title: copy.modal.sections[2] },
  ] as const;
  const isOpen = Boolean(project && caseStudy);
  const motionDuration = reduceMotion ? 0.01 : 0.28;

  useEffect(() => {
    if (!isOpen) return;
    setIsClosing(false);
    const activeElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const scrollRoot = document.querySelector<HTMLElement>('.application-shell');
    const previousOverflow = scrollRoot?.style.overflowY;
    if (scrollRoot) scrollRoot.style.overflowY = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.clearTimeout(closeTimerRef.current);
      if (scrollRoot) scrollRoot.style.overflowY = previousOverflow ?? '';
      if (activeElement?.isConnected) activeElement.focus();
    };
  }, [isOpen, project?.id]);

  const requestClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, reduceMotion ? 20 : 280);
  };

  const onDialogKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      requestClose();
      return;
    }
    if (event.key !== 'Tab' || !dialogRef.current) return;

    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable.item(0);
    const last = focusable.item(focusable.length - 1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) requestClose();
  };

  if (!project || !caseStudy) return null;

  const fadeState = isClosing ? { opacity: 0 } : { opacity: 1 };
  const panelState = isClosing
    ? (reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 })
    : { opacity: 1, y: 0, scale: 1 };

  return createPortal(
    <div className="project-case-overlay" onMouseDown={onBackdropMouseDown}>
      <motion.div
        className="project-case-backdrop"
        initial={{ opacity: 0 }}
        animate={fadeState}
        transition={{ duration: motionDuration }}
        aria-hidden="true"
      />
      <motion.section
        ref={dialogRef}
        className="project-case-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-case-title"
        aria-describedby="project-case-summary"
        tabIndex={-1}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
        animate={panelState}
        transition={{ duration: motionDuration, ease: [0.22, 0.7, 0.2, 1] }}
        onKeyDown={onDialogKeyDown}
      >
        <header className="project-case-header">
          <div>
            <span>{copy.modal.fileLabel} / {String(project.id).padStart(2, '0')}</span>
            <span className="project-case-status">{project.access ? copy.modal.privateSystem : copy.modal.caseStudy}</span>
          </div>
          <button ref={closeButtonRef} type="button" className="project-case-close" onClick={requestClose} aria-label={copy.modal.closeAria}>
            <X size={18} aria-hidden="true" />
            <span>{copy.modal.close}</span>
          </button>
        </header>

        <div className="project-case-body">
          <div className="project-case-narrative">
            <div className="project-case-title-block">
              <span className="project-case-kicker">{project.subtitle ?? 'SISTEMA EM PRODUÇÃO'}</span>
              <h2 id="project-case-title">{project.title}</h2>
              <p id="project-case-summary">{project.description}</p>
            </div>
            <div className="project-case-sections">
              {caseSections.map((section, index) => <motion.section
                key={section.key}
                className="project-case-section"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={isClosing ? { opacity: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: motionDuration, delay: isClosing || reduceMotion ? 0 : 0.08 + index * 0.07, ease: [0.22, 0.7, 0.2, 1] }}
              >
                <span>{section.index} / {section.title}</span>
                <p>{caseStudy[section.key]}</p>
              </motion.section>)}
            </div>
          </div>

          <div className="project-case-architecture" aria-label={`${copy.modal.architecture}: ${project.title}`}>
            <div className="project-case-architecture-heading">
              <span>{copy.modal.flow}</span>
              <h3>{copy.modal.architecture}</h3>
            </div>
            <div className="project-case-flow">
              {caseStudy.architecture.map((stage, index) => <div className="project-case-flow-item" key={stage.label}>
                <motion.article
                  className="project-case-stage"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
                  animate={isClosing ? { opacity: 0 } : { opacity: 1, x: 0 }}
                  transition={{ duration: motionDuration, delay: isClosing || reduceMotion ? 0 : 0.12 + index * 0.075, ease: [0.22, 0.7, 0.2, 1] }}
                >
                  <span className="project-case-stage-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{stage.label}</h4>
                    <div className="project-case-nodes">
                      {stage.nodes.map(node => <span key={node}>{node}</span>)}
                    </div>
                  </div>
                </motion.article>
                {index < caseStudy.architecture.length - 1 && <motion.div
                  className="project-case-connector"
                  aria-hidden="true"
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={isClosing ? { opacity: 0, scaleY: 0 } : { opacity: 1, scaleY: 1 }}
                  transition={{ duration: motionDuration, delay: isClosing || reduceMotion ? 0 : 0.16 + index * 0.075 }}
                ><span /></motion.div>}
              </div>)}
            </div>
            <div className="project-case-stack">
              {project.techStack.slice(0, 6).map(technology => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        </div>
      </motion.section>
    </div>,
    document.body,
  );
}
