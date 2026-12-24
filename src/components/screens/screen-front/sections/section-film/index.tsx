import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import homeExtra from '../../../../../config/home-extra.json';
import { useVmScreen } from '../../../../../stores/vm-screen';
import { track } from '../../../../../utils/analytics';
import SafeArea from '../../../../_commons/safe-area';

// "Now hiring: factory roofs". A short silent loop plays when the section comes near the screen;
// the 30 second film, with sound, is fetched only when a visitor presses play.
// Phones get the vertical cut. /img is cached for a year, so a changed file needs a new name.
const DIR = '/img/film';
const PHONE = '(max-width: 767px)';
const media = (query: string) => window.matchMedia?.(query).matches ?? false;

type Stage = 'preview' | 'film' | 'ended';

const SectionFilm = () => {
  const { locale = 'th' } = useVmScreen();
  const t = homeExtra[locale].film;
  const box = useRef<HTMLDivElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [loopSrc, setLoopSrc] = useState('');
  const [moving, setMoving] = useState(false);
  const [stage, setStage] = useState<Stage>('preview');

  // Load the loop near the screen, and rest it whenever it is out of view.
  useEffect(() => {
    const saver = (navigator as { connection?: { saveData?: boolean } })
      .connection?.saveData;
    const still = media('(prefers-reduced-motion: reduce)');
    if (!box.current || saver || still || !('IntersectionObserver' in window))
      return undefined;
    let stopped = false;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoopSrc(
            `${DIR}/roof-loop${media(PHONE) ? '-phone' : ''}-v1.mp4`
          );
          if (stopped) loop.current?.play().catch(() => undefined);
          stopped = false;
        } else if (loop.current && !loop.current.paused) {
          loop.current.pause();
          stopped = true;
        }
      },
      { rootMargin: '200px 0px' }
    );
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  const toggleLoop = () => {
    const v = loop.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  };

  // play() must run inside the click itself, or phones refuse to start the sound.
  const playFilm = () => {
    const v = film.current;
    if (!v) return;
    const phone = media(PHONE);
    if (!v.getAttribute('src'))
      v.src = `${DIR}/roof-film${phone ? '-phone' : ''}-v2.mp4`;
    v.currentTime = 0;
    v.play().catch(() => undefined);
    v.focus({ preventScroll: true });
    loop.current?.pause();
    track(stage === 'ended' ? 'film_replay' : 'film_play', {
      film: 'roof-30s',
      version: phone ? 'vertical' : 'wide',
      locale,
    });
    setStage('film');
  };

  // Thai has no spaces between words: keep each phrase of the title whole.
  const title =
    locale === 'th'
      ? t.title.split(' ').map((phrase) => (
          <span key={phrase} className="inline-block mr-2">
            {phrase}
          </span>
        ))
      : t.title;

  return (
    <section id="film" className="py-14 lg:py-24 bg-gray-footer text-white">
      <SafeArea>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 items-center">
          <div className="lg:col-span-4 flex flex-col gap-y-4">
            <h2 className="text-2hxl lg:text-4hxl font-semibold !leading-[1.3]">
              {title}
            </h2>
            <p className="text-base lg:text-lg text-white-a70">{t.lead}</p>
            <Link
              to={`/${locale}/free-assessment`}
              onClick={() => track('film_cta', { place: 'text', locale })}
              className="hidden lg:inline-block self-start mt-2 px-6 py-3.5 rounded-lg bg-cta-primary text-base font-medium text-white"
            >
              {t.cta}
            </Link>
            <p className="text-sm text-white-a70">{t.note}</p>
          </div>

          <div className="lg:col-span-8">
            <div
              ref={box}
              className="relative mx-auto w-full max-w-[340px] aspect-[9/16] md:max-w-none md:aspect-video overflow-hidden rounded-xl bg-black"
            >
              <picture>
                <source
                  media={PHONE}
                  srcSet={`${DIR}/roof-poster-phone-v1.jpg`}
                />
                <img
                  src={`${DIR}/roof-poster-v1.jpg`}
                  alt={t.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </picture>
              {loopSrc && (
                <video
                  ref={loop}
                  src={loopSrc}
                  muted
                  loop
                  autoPlay
                  playsInline
                  disablePictureInPicture
                  tabIndex={-1}
                  aria-hidden="true"
                  onPlaying={() => setMoving(true)}
                  onPause={() => setMoving(false)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <video
                ref={film}
                preload="none"
                playsInline
                controls={stage === 'film'}
                aria-label={t.name}
                tabIndex={stage === 'film' ? 0 : -1}
                onEnded={() => {
                  track('film_complete', { film: 'roof-30s', locale });
                  setStage('ended');
                }}
                className={`absolute inset-0 w-full h-full bg-black object-contain ${stage === 'preview' ? 'invisible' : ''}`}
              >
                {locale === 'en' && (
                  <track
                    kind="subtitles"
                    srcLang="en"
                    label="English"
                    src={`${DIR}/roof-film-en-v1.vtt`}
                    default
                  />
                )}
              </video>

              {stage === 'preview' && (
                <>
                  <button
                    type="button"
                    onClick={playFilm}
                    aria-label={t.playLabel}
                    className="group absolute inset-0 w-full h-full flex items-center justify-center md:items-end md:pb-10 bg-gradient-to-t from-black-a70 to-transparent"
                  >
                    <span className="flex items-center gap-x-3 pl-3 pr-6 py-2.5 rounded-full bg-cta-primary text-lg font-semibold text-white transition-transform group-hover:scale-105">
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 40 40"
                        aria-hidden="true"
                      >
                        <circle cx="20" cy="20" r="20" fill="#fff" />
                        <path d="M15.5 11.5l13 8.5-13 8.5z" fill="#C2410C" />
                      </svg>
                      {t.play}
                    </span>
                  </button>
                  {loopSrc && (
                    <button
                      type="button"
                      onClick={toggleLoop}
                      aria-label={moving ? t.pause : t.resume}
                      className="absolute right-3 bottom-3 w-11 h-11 rounded-full bg-black-a50 flex items-center justify-center"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        {moving ? (
                          <path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" />
                        ) : (
                          <path d="M3 1l10 6-10 6z" />
                        )}
                      </svg>
                    </button>
                  )}
                </>
              )}

              {stage === 'ended' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-y-5 px-6 bg-black-a70 text-center">
                  <p className="text-xl lg:text-3hxl font-semibold !leading-[1.35]">
                    {title}
                  </p>
                  <Link
                    to={`/${locale}/free-assessment`}
                    onClick={() => track('film_cta', { place: 'end', locale })}
                    className="px-7 py-4 rounded-lg bg-cta-primary text-lg font-semibold text-white"
                  >
                    {t.cta}
                  </Link>
                  <button
                    type="button"
                    onClick={playFilm}
                    className="px-4 py-3 text-base font-medium underline underline-offset-4"
                  >
                    {t.replay}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </SafeArea>
    </section>
  );
};

export default SectionFilm;
