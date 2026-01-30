/**
 * CursorPortalHero — Cinematic cursor-follow portal reveal (desktop only).
 *
 * Why useRef instead of state for cursor/smoothed position:
 * - Updating React state on every mousemove would trigger a re-render every frame (~60/sec).
 * - Re-renders would re-run the component tree and layout, hurting 60fps and causing jank.
 * - Refs hold mutable values that don’t trigger re-renders; we update the DOM directly
 *   in requestAnimationFrame, so animation stays on the compositor and stays smooth.
 *
 * Motion smoothing (inertia):
 * - We store raw cursor position in a ref and a "smoothed" position that we lerp each frame.
 * - smoothed += (cursor - smoothed) * LERP_FACTOR (e.g. 0.08). The portal follows the
 *   smoothed position, so it lags behind the cursor for a cinematic, premium feel.
 *
 * Mask blending:
 * - We use CSS mask-image (and -webkit-mask-image) with a radial-gradient, not clip-path.
 * - clip-path would give a hard edge; the radial gradient gives a fully visible center
 *   and smoothly feathered edges that fade into the background (fog/vignette/noise
 *   sit on top and blend the portal into the scene).
 *
 * Cursor-in / out:
 * - The reveal is only visible while the cursor is inside the section (isCursorInside).
 * - On mouseLeave we set isCursorInside to false; the portal and glow use opacity with
 *   transition-opacity so they animate back to 0 and fully hide the alternate background.
 */

import { ParticleBackground } from "./ParticleBackground";
import React, {
  useRef,
  useEffect,
  useCallback,
  useState,
  type ReactNode,
} from "react";

const LERP_FACTOR = 0.08;
const STOP_THRESHOLD_PX = 0.5;
/** Inner radius: fully visible center of the portal. */
const PORTAL_INNER_PX = 180;
/** Outer radius: edge of the soft feather (mask fades to transparent by here). */
const PORTAL_OUTER_PX = 380;

const DESKTOP_MEDIA = "(min-width: 1024px) and (hover: hover)";

export interface CursorPortalHeroProps {
  /** Default hero background (visible everywhere; on mobile this is the only bg). */
  defaultBackground: string;
  /** Alternate "portal" background revealed under the cursor (image URL or CSS value). */
  portalBackground: string;
  /** Optional: use a video element inside the portal instead of background image. */
  portalVideoSrc?: string;
  /** Optional: soft red glow around the portal. */
  showPortalGlow?: boolean;
  /** Hero content (title, CTA, etc.) — stays above the effect and fully interactive. */
  children: ReactNode;
  /** Extra class for the section (e.g. stranger-bg). */
  className?: string;
}

export function CursorPortalHero({
  defaultBackground,
  portalBackground,
  portalVideoSrc,
  showPortalGlow = true,
  children,
  className = "",
}: CursorPortalHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portalLayerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const cursorRef = useRef({ x: 0, y: 0 });
  const smoothedRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const tickingRef = useRef(false);

  const [isDesktop, setIsDesktop] = useState(false);
  /** Reveal is only visible while cursor is inside the section; animates to 0 on leave. */
  const [isCursorInside, setIsCursorInside] = useState(false);

  const tick = useCallback(() => {
    const section = sectionRef.current;
    const portal = portalLayerRef.current;
    const glow = glowRef.current;
    if (!section || !portal) return;

    const cursor = cursorRef.current;
    const smoothed = smoothedRef.current;

    smoothed.x += (cursor.x - smoothed.x) * LERP_FACTOR;
    smoothed.y += (cursor.y - smoothed.y) * LERP_FACTOR;

    const dx = cursor.x - smoothed.x;
    const dy = cursor.y - smoothed.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    const maskX = smoothed.x;
    const maskY = smoothed.y;
    // Feathered radial: fully visible center, smooth fade to transparent at outer edge.
    const maskValue =
      `radial-gradient(circle ${PORTAL_OUTER_PX}px at ${maskX}px ${maskY}px, ` +
      `white 0%, white ${(PORTAL_INNER_PX / PORTAL_OUTER_PX) * 100}%, ` +
      `rgba(255,255,255,0.7) 55%, rgba(255,255,255,0.2) 75%, transparent 100%)`;

    portal.style.maskImage = maskValue;
    portal.style.webkitMaskImage = maskValue;
    portal.style.maskPosition = "0 0";
    portal.style.webkitMaskPosition = "0 0";
    portal.style.maskSize = "100% 100%";
    portal.style.webkitMaskSize = "100% 100%";
    portal.style.maskRepeat = "no-repeat";
    portal.style.webkitMaskRepeat = "no-repeat";

    if (showPortalGlow && glow) {
      glow.style.left = `${smoothed.x}px`;
      glow.style.top = `${smoothed.y}px`;
    }

    if (dist > STOP_THRESHOLD_PX) {
      rafIdRef.current = requestAnimationFrame(tick);
    } else {
      tickingRef.current = false;
    }
  }, [showPortalGlow]);

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_MEDIA);
    const update = () => setIsDesktop(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  // Initialize portal position to section center and run one tick so mask/glow render.
  useEffect(() => {
    if (!isDesktop || !sectionRef.current) return;
    const el = sectionRef.current;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    cursorRef.current.x = cx;
    cursorRef.current.y = cy;
    smoothedRef.current.x = cx;
    smoothedRef.current.y = cy;
    requestAnimationFrame(tick);
  }, [isDesktop, tick]);

  const onMouseEnter = useCallback(() => {
    if (isDesktop) setIsCursorInside(true);
  }, [isDesktop]);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!isDesktop) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      cursorRef.current.x = e.clientX - rect.left;
      cursorRef.current.y = e.clientY - rect.top;
      if (!tickingRef.current) {
        tickingRef.current = true;
        rafIdRef.current = requestAnimationFrame(tick);
      }
    },
    [isDesktop, tick]
  );

  const onMouseLeave = useCallback(() => {
    setIsCursorInside(false);
    if (rafIdRef.current != null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    tickingRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const showPortal = isDesktop;

  return (
    <section
      ref={sectionRef}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative min-h-screen flex items-center justify-center overflow-hidden bg-black ${className}`}
    >
      <ParticleBackground />
      {/* Default background — always visible (dark fallback while image loads) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-black"
        style={{
          backgroundImage: defaultBackground ? `url('${defaultBackground}')` : undefined,
          filter: "brightness(1.4) contrast(1) saturate(1.1)",
        }}
      />

      {/* Portal layer: visible only while cursor is inside; fades to 0 on leave */}
      {showPortal && (
        <div
          ref={portalLayerRef}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none cursor-portal-layer transition-opacity duration-300 ease-out"
          style={{
            opacity: isCursorInside ? 1 : 0,
            ...(portalVideoSrc
              ? {}
              : {
                  backgroundImage: `url('${portalBackground}')`,
                  filter: "brightness(2.1) saturate(1)",
                }),
          }}
        >
          {portalVideoSrc && (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden cursor-portal-video">
              <video
                className="min-w-full min-h-full w-auto h-auto object-cover"
                src={portalVideoSrc}
                autoPlay
                muted
                loop
                playsInline
              />
            </div>
          )}
        </div>
      )}

      {/* Optional: soft red glow at portal center (desktop only); fades with reveal */}
      {showPortal && showPortalGlow && (
        <div
          ref={glowRef}
          className="absolute w-[420px] h-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none cursor-portal-glow transition-opacity duration-300 ease-out"
          style={{ left: 0, top: 0, opacity: isCursorInside ? 1 : 0 }}
          aria-hidden
        />
      )}

      {/* Top gradient: blends hero with navbar so they feel like one surface */}
      <div className="absolute top-0 left-0 right-0 h-24 md:h-28 bg-gradient-to-b from-black/50 via-black/20 to-transparent z-20 pointer-events-none" />

      {/* Overlays: fog, vignette, noise — blend portal into the scene */}
      <div className="absolute inset-0 bg-black/35 z-20 pointer-events-none" />
      <div className="absolute inset-0 fog-overlay z-20 pointer-events-none" />
      <div className="absolute inset-0 noise-overlay z-20 pointer-events-none" />
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Hero content — above overlays, fully clickable and readable */}
      <div className="relative z-30 w-full flex-shrink-0 flex items-center justify-center">
        {children}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
    </section>
  );
}
