import { useCallback, useEffect } from 'react';

import {
  loadImpact,
  startStage,
  useImpact,
  useTicker,
} from '../../../../../utils/impact-ticker';
import {
  LiveFigure,
  reducedMotion,
  srMillions,
} from '../../../../_commons/impact-number';
import { impactCopy } from '../section-impact/copy';
import '../section-impact/impact.css';
import { OPEN_IMPACT_EVENT, loadImpactSection } from '../section-impact/lazy';

const selHeroKwh = (s: { heroKwh: number }) => s.heroKwh;
const selHeroCo2 = (s: { heroCo2: number }) => s.heroCo2;

// A quiet live chip inside the hero: proof on the first screen, before anyone
// scrolls. It is a link to the results section, not a button.
const ImpactChip = ({ locale }: { locale: string }) => {
  const c = impactCopy(locale);
  // idempotent: marks the chip's count-up as already done, so the first paint shows the real figure
  startStage('hero', true);
  const data = useImpact();
  const daylight = useTicker((s) => s.daylight);
  // Same live value the visible counter reaches, rounded to 0.1 million so the label rarely changes.
  const liveTenthMillions = useTicker((s) => Math.round(s.liveKwh / 1e5));

  useEffect(() => {
    loadImpact();
  }, []);

  const onClick = useCallback((e: React.MouseEvent) => {
    const el = document.getElementById('impact');
    if (!el) return;
    e.preventDefault();
    // The section is a lazy chunk: start loading it now, show its reserved space straight away,
    // and settle on the real section once it has rendered so the visitor never lands on blank space.
    window.dispatchEvent(new Event(OPEN_IMPACT_EVENT));
    el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    loadImpactSection().then(() =>
      window.setTimeout(() => {
        document.getElementById('impact')?.scrollIntoView({ behavior: 'auto' });
      }, 350)
    );
  }, []);

  return (
    <a
      href="#impact"
      onClick={onClick}
      className={`pe-chip ${daylight ? 'pe-day' : 'pe-night'}`}
    >
      <span className="sr-only">{`${c.chipLabel} ${srMillions(liveTenthMillions * 1e5, locale)}. ${c.chipAria}`}</span>
      <span className="pe-dot" aria-hidden="true" />
      <span aria-hidden="true" className="pe-lbl">{c.chipLabel}</span>
      <span aria-hidden="true" className="pe-lbl-s">{c.chipLabelShort}</span>
      <b aria-hidden="true">
        <LiveFigure select={selHeroKwh} reserve={8.9} /> kWh
      </b>
      <em aria-hidden="true">
        · {c.chipCo2} <LiveFigure select={selHeroCo2} reserve={4.5} />{' '}
        {c.chipTonnes}
      </em>
    </a>
  );
};

export default ImpactChip;
