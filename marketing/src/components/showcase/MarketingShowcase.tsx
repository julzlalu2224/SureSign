'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '@/lib/useReducedMotion';

/**
 * Responsive wrapper for the rendered Remotion showcase clips (from the
 * product-explainer repo). Remotion owns the motion inside the clip; this
 * component only decides WHICH file to load and WHEN.
 *
 *  - One clip per viewport class: `desktop` (landscape) at >= 768px, `mobile`
 *    (square / portrait) below it. Space is reserved with CSS aspect-ratio per
 *    breakpoint and the poster is a <picture>, so neither the first paint nor
 *    the source choice can shift layout. The <video> element is only mounted
 *    after the clip nears the viewport, and the source is chosen at that moment.
 *  - WebM first, MP4 fallback. preload="none"; no request for a clip until it
 *    is within `rootMargin` of the viewport (`priority` attaches immediately).
 *  - Plays only while visible and the tab is visible. Muted, looped, inline.
 *  - prefers-reduced-motion: poster only, no <video> element at all.
 *  - Decorative (aria-hidden) unless `label` is given.
 */

export type ShowcaseClip = {
  mp4: string;
  webm?: string;
  poster: string;
  width: number;
  height: number;
};

type Props = {
  desktop: ShowcaseClip;
  /** Square / portrait variant for phones. Falls back to `desktop` when omitted. */
  mobile?: ShowcaseClip;
  label?: string;
  priority?: boolean;
  /** Adds a visible pause / play control (for large, prominent clips). */
  pausable?: boolean;
  /** A hairline along the bottom edge that tracks the loop's playback position. */
  progress?: boolean;
  rootMargin?: string;
  className?: string;
  /** Classes for the media layer only (e.g. an edge-fade mask) so overlays such as the pause button stay crisp. */
  mediaClassName?: string;
  style?: CSSProperties;
};

const MOBILE_QUERY = '(max-width: 767px)';

export function MarketingShowcase({ desktop, mobile, label, priority = false, pausable = false, progress = false, rootMargin = '300px 0px', className = '', mediaClassName = '', style }: Props) {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [clip, setClip] = useState<ShowcaseClip | null>(null);
  const [playing, setPlaying] = useState(false);
  // A decode error (MEDIA_ERR_DECODE) does not make the browser try the next <source>, so handle it here:
  // WebM -> MP4 once, then give up and fall back to the poster.
  const [userPaused, setUserPaused] = useState(false);
  const [mp4Only, setMp4Only] = useState(false);
  const [failed, setFailed] = useState(false);

  const pick = () => (mobile && window.matchMedia(MOBILE_QUERY).matches ? mobile : desktop);

  useEffect(() => {
    if (reduced) return;
    if (priority) {
      // Defer so an above-the-fold clip never competes with first render / LCP.
      const id = window.setTimeout(() => setClip(pick()), 600);
      return () => window.clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, priority]);

  useEffect(() => {
    if (reduced || !box.current) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setClip((c) => c ?? pick());
      },
      { rootMargin, threshold: 0.01 },
    );
    io.observe(box.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, rootMargin]);

  // load() must run after the <source> children exist, and before play().
  useEffect(() => {
    if (clip && !reduced && !failed) video.current?.load();
  }, [clip, reduced, mp4Only, failed]);

  const onVideoError = () => {
    if (!mp4Only && clip?.webm) setMp4Only(true);
    else setFailed(true);
  };

  // Pause/resume with visibility. `playing` is driven by the element's own events (not a play() promise),
  // so a rejected/aborted promise can never leave the poster stuck on top of a running video.
  useEffect(() => {
    const v = video.current;
    if (!v || reduced || !clip || failed) return;
    const sync = () => {
      if (inView && !document.hidden && !userPaused) v.play().catch(() => {});
      else v.pause();
    };
    const onPlaying = () => setPlaying(true);
    const onStop = () => setPlaying(false);
    v.addEventListener('playing', onPlaying);
    v.addEventListener('pause', onStop);
    v.addEventListener('emptied', onStop);
    v.addEventListener('canplay', sync); // a play() issued before the data arrived is retried here
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('pause', onStop);
      v.removeEventListener('emptied', onStop);
      v.removeEventListener('canplay', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [inView, clip, reduced, failed, userPaused]);

  // Writes straight to the DOM (no React state) so tracking playback never re-renders the component.
  useEffect(() => {
    if (!progress || reduced || failed || !playing) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v && bar.current && v.duration) bar.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, reduced, failed, playing]);

  const m = mobile ?? desktop;
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const };

  return (
    <div
      ref={box}
      className={`relative w-full overflow-hidden [aspect-ratio:var(--ar-m)] md:[aspect-ratio:var(--ar-d)] ${className}`}
      style={{ ['--ar-d' as string]: `${desktop.width} / ${desktop.height}`, ['--ar-m' as string]: `${m.width} / ${m.height}`, ...style }}
      {...a11y}
    >
      <div className={`absolute inset-0 ${mediaClassName}`}>
      <picture>
        {mobile ? <source media={MOBILE_QUERY} srcSet={mobile.poster} /> : null}
        <img
          src={desktop.poster}
          alt=""
          width={desktop.width}
          height={desktop.height}
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
          style={{ opacity: playing && !reduced && !failed ? 0 : 1 }}
        />
      </picture>
      {reduced || failed ? null : (
        <video
          ref={video}
          muted
          autoPlay
          onError={onVideoError}
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          poster={clip?.poster}
          className="absolute inset-0 h-full w-full object-cover"
        >
          {clip?.webm && !mp4Only ? <source src={clip.webm} type="video/webm" /> : null}
          {clip ? <source src={clip.mp4} type="video/mp4" /> : null}
        </video>
      )}
      </div>
      {progress && !reduced && !failed ? (
        <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-[3px] bg-black/10">
          <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
        </div>
      ) : null}
      {pausable && !reduced && !failed && clip ? (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? 'Play video' : 'Pause video'}
          className="absolute bottom-3 right-3 z-10 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75 focus-visible:outline-white"
        >
          {userPaused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
        </button>
      ) : null}
    </div>
  );
}
