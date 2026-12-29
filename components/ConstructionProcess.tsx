'use client';

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import styles from './ConstructionProcess.module.css';

type Stage = { title: string; timing: string; text: string };
const staticQuery = '(prefers-reduced-motion: reduce), (max-height: 600px)';
const subscribeStaticMode = (onChange: () => void) => {
  const query = window.matchMedia(staticQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const readStaticMode = () => window.matchMedia(staticQuery).matches;
const serverStaticMode = () => false;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function StageScene({ stage, index, progress, active, staticMode }: {
  stage: Stage; index: number; progress: MotionValue<number>; active: boolean; staticMode: boolean;
}) {
  const opacity = useTransform(progress, value => {
    const phase = value * 4 - index;
    if ((index === 0 && phase < .12) || (index === 3 && phase > .88)) return 1;
    return Math.min(clamp((phase + .12) / .24), clamp((1.12 - phase) / .24));
  });
  const offset = useTransform(progress, value => {
    const phase = value * 4 - index;
    const enter = index === 0 ? 0 : (1 - clamp((phase + .12) / .24)) * 65;
    const leave = index === 3 ? 0 : clamp((phase - .88) / .24) * -65;
    return enter + leave;
  });
  const numberOffset = useTransform(offset, value => value * 1.7);
  const textOffset = useTransform(offset, value => value * .65);

  return (
    <motion.article id={`process-stage-${index}`} aria-labelledby={`process-stage-title-${index}`} aria-hidden={staticMode ? undefined : !active} className={styles.scene} style={{ opacity }}>
      <motion.div className={styles.number} style={{ y: numberOffset }} aria-hidden="true">0{index + 1}</motion.div>
      <motion.div className={styles.sceneCopy} style={{ y: textOffset }}>
        <p className={styles.timing}>{stage.timing}</p>
        <h3 id={`process-stage-title-${index}`}>{stage.title}</h3>
        <p className={styles.description}>{stage.text}</p>
      </motion.div>
    </motion.article>
  );
}

export default function ConstructionProcess({ stages, fr }: { stages: Stage[]; fr: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);
  const staticMode = useSyncExternalStore(subscribeStaticMode, readStaticMode, serverStaticMode);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: .45, restDelta: .0001 });
  useMotionValueEvent(progress, 'change', value => setActiveStage(Math.min(3, Math.max(0, Math.floor(value * 4)))));

  function goToStage(index: number) {
    if (staticMode) {
      document.getElementById(`process-stage-${index}`)?.scrollIntoView({ block: 'center', behavior: 'auto' });
      return;
    }
    const element = track.current;
    if (!element) return;
    const start = element.getBoundingClientRect().top + window.scrollY;
    const distance = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + distance * ((index + .5) / stages.length), behavior: 'smooth' });
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % stages.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + stages.length - 1) % stages.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = stages.length - 1;
    else return;
    event.preventDefault();
    buttons.current[next]?.focus({ preventScroll: true });
    goToStage(next);
  }

  return (
    <div ref={track} className={`${styles.track} ${staticMode ? styles.static : ''}`} data-process-track>
      <div className={styles.sticky} data-process-sticky>
        <div className={styles.topline}>
          <p><ArrowDown size={15} aria-hidden="true" />{fr ? 'Faites défiler pour découvrir les étapes' : 'Scroll to explore the stages'}</p>
          <a href="#process-summary">{fr ? 'Passer à la suite' : 'Skip the walkthrough'}<ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <ol className={styles.steps} aria-label={fr ? 'Étapes de construction' : 'Construction stages'}>
          {stages.map((stage, index) => (
            <li key={index}>
              <button ref={element => { buttons.current[index] = element; }} type="button" onClick={() => goToStage(index)} onKeyDown={event => handleKey(event, index)} aria-current={!staticMode && activeStage === index ? 'step' : undefined} aria-controls={`process-stage-${index}`} className={styles.step}>
                <span className={styles.stepNumber}>0{index + 1}</span><span>{stage.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.scenes}>
          {stages.map((stage, index) => <StageScene key={index} stage={stage} index={index} progress={progress} active={activeStage === index} staticMode={staticMode} />)}
        </div>
        <div className={styles.bottomline}>
          <p role="status">{fr ? 'Étape' : 'Stage'} <span>0{activeStage + 1}</span> / 04</p>
          <p>{fr ? 'De la dalle à la maison terminée.' : 'From the slab to the finished home.'}</p>
        </div>
        <div className={styles.progress} aria-hidden="true"><motion.div style={{ scaleX: progress }} /></div>
      </div>
    </div>
  );
}
