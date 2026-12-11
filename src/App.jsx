import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { budgetOptions, business, gallery, navLinks, priorityOptions, reels, services, testimonials } from './data.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const STORY_FRAME_COUNT = 139;
const frameUrl = index => `/assets/frames/f_${String(index + 1).padStart(3, '0')}.webp`;

function buildWhatsAppUrl(text, rawPhone = business.whatsapp) {
  const digits = String(rawPhone || business.whatsapp).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

function openWhatsAppRedirect(url) {
  const inIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  if (inIframe) {
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (popup) return;
  }

  window.location.assign(url);
}

function LenisGsapBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    lenis.on('scroll', ScrollTrigger.update);
    const onTick = time => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(onTick);
    };
  }, [lenis]);
  return null;
}

function usePage(title) {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  useEffect(() => {
    document.title = `${title} | A'nY EVENTS`;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const rafId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    const timerId = setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 180);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
  }, [title]);
}

function usePageScrollEffects(scopeRef, deps = []) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-scrub-media]', scope).forEach(wrap => {
        const img = wrap.querySelector('img') || wrap;
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.09 },
          {
            yPercent: 6,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.25,
            },
          },
        );
      });

      gsap.utils.toArray('[data-scrub-lift]', scope).forEach(el => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 64%',
              scrub: 0.25,
            },
          },
        );
      });
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function Reveal({ children, className = '' }) {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.is-visible)');
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    }), { threshold: .12 });
    items.forEach(item => io.observe(item));
    return () => io.disconnect();
  }, []);
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lenis = useLenis();
  const isLightHeader = location.pathname !== '/';

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
    return () => {
      document.body.classList.remove('menu-open');
      lenis?.start();
    };
  }, [open, lenis]);

  return <header className={`site-header ${isLightHeader ? 'is-light' : ''} ${open ? 'nav-drawer-open' : ''}`.trim()}>
    <Link className="brand" to="/" aria-label="A'nY EVENTS home"><img src="/assets/any-logo.png" alt="A'nY EVENTS — An Elite & Elegant" /></Link>
    <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
      {navLinks.map(([name, href]) => <NavLink key={href} to={href} end={href === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{name}</NavLink>)}
      <Link className="nav-book" to="/book">Plan a celebration <span>↗</span></Link>
    </nav>
    <button
      type="button"
      className={`menu-toggle ${open ? 'on' : ''}`}
      onClick={() => setOpen(!open)}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      <i /><i />
    </button>
  </header>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <img src="/assets/any-logo.png" alt="A'nY EVENTS" />
      <div>
        <span className="eyebrow">THE ART OF EXTRAORDINARY EXPERIENCES</span>
        <h2>Let’s make a<br /><em>moment</em> of it.</h2>
      </div>
      <Link className="round-link" to="/book" aria-label="Plan your event">↗</Link>
    </div>

    <div className="footer-grid">
      <div className="footer-col">
        <span className="eyebrow gold">DIRECT CONTACT</span>
        <a className="footer-link" href={`tel:+${business.phoneRaw}`}>
          <span>Official</span>
          <strong>{business.phone}</strong>
        </a>
        <a className="footer-link" href={`tel:+${business.partnerPhoneRaw}`}>
          <span>Partner</span>
          <strong>{business.partnerPhone}</strong>
        </a>
        <a className="footer-link" href={`mailto:${business.email}`}>
          <span>Email</span>
          <strong>{business.email}</strong>
        </a>
      </div>

      <div className="footer-col">
        <span className="eyebrow gold">LOCATION &amp; HOURS</span>
        <p className="footer-address">{business.address}</p>
        <p className="footer-hours">{business.hours}</p>
        <a className="under-link light footer-map-link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
          View on Google Maps <span>↗</span>
        </a>
      </div>

      <div className="footer-col">
        <span className="eyebrow gold">FOLLOW A'N Y EVENTS</span>
        <div className="footer-social-icons">
          <a
            className="footer-social-icon is-instagram"
            href={business.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram (${business.socials.instagramHandle})`}
            title={`Instagram · ${business.socials.instagramHandle}`}
          >
            <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
              <defs>
                <radialGradient id="ig-brand-grad" cx="30%" cy="107%" r="150%">
                  <stop offset="0%" stopColor="#fdf497" />
                  <stop offset="5%" stopColor="#fdf497" />
                  <stop offset="45%" stopColor="#fd5949" />
                  <stop offset="65%" stopColor="#d6249f" />
                  <stop offset="92%" stopColor="#962fbf" />
                </radialGradient>
              </defs>
              <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-brand-grad)" />
              <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
              <circle cx="12" cy="12" r="3.6" fill="none" stroke="#ffffff" strokeWidth="1.7" />
              <circle cx="16.5" cy="7.5" r="1" fill="#ffffff" />
            </svg>
          </a>
          <a
            className="footer-social-icon is-youtube"
            href={business.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`YouTube (${business.socials.youtubeHandle})`}
            title={`YouTube · ${business.socials.youtubeHandle}`}
          >
            <svg viewBox="0 0 24 24" width="34" height="26" aria-hidden="true">
              <rect x="1" y="3.2" width="22" height="17.6" rx="4.6" fill="#FF0000" />
              <polygon points="9.8,7.9 16.4,12 9.8,16.1" fill="#ffffff" />
            </svg>
          </a>
          <a
            className="footer-social-icon is-whatsapp"
            href={buildWhatsAppUrl("Hello A'nY EVENTS, I would like to enquire about an upcoming celebration.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Chat"
            title={`WhatsApp · ${business.phone}`}
          >
            <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
              <path d="M12 1.8a10.2 10.2 0 0 0-8.8 15.4L1.9 22l4.9-1.3A10.2 10.2 0 1 0 12 1.8Z" fill="#25D366" />
              <path d="M15.82 13.39c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.5-1.3-.7-1.7-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.2-.1-.4-.2Z" fill="#ffffff" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} A'nY EVENTS</span>
      <span>We Make Every Celebration Special · {business.googleRating.toFixed(1)} ★ on Google ({business.googleReviewCount} Reviews)</span>
      <div>
        <Link to="/contact">Contact</Link>
        <Link to="/services">Services</Link>
        <Link to="/portfolio">Our work</Link>
        <Link to="/testimonials">Testimonials</Link>
      </div>
    </div>
  </footer>;
}

function PageIntro({ kicker, title, lead }) { return <section className="page-intro"><span className="eyebrow">{kicker}</span><h1>{title}</h1>{lead && <p>{lead}</p>}</section>; }
function Photo({ src, alt, className = '', onClick, eager = false }) { return <img className={className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onClick={onClick} />; }

function Home() {
  usePage('Home');
  const storyRef = useRef(null);
  const frameBoxRef = useRef(null);
  const canvasRef = useRef(null);
  const featureRef = useRef(null);
  const ribbonRef = useRef(null);
  const statementRef = useRef(null);

  useEffect(() => {
    const storyEl = storyRef.current;
    const frameBoxEl = frameBoxRef.current;
    const canvas = canvasRef.current;
    const featureEl = featureRef.current;
    const ribbonEl = ribbonRef.current;
    const statementEl = statementRef.current;
    if (!storyEl || !frameBoxEl || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    let currentFrameIndex = 0;
    const images = new Array(STORY_FRAME_COUNT);

    const drawImageCover = img => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!cw || !ch || !iw || !ih) return;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.44;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const drawNearest = index => {
      const clamped = Math.max(0, Math.min(STORY_FRAME_COUNT - 1, index));
      const direct = images[clamped];
      if (direct && direct.complete && direct.naturalWidth) {
        drawImageCover(direct);
        return;
      }
      for (let offset = 1; offset < STORY_FRAME_COUNT; offset++) {
        const prev = images[clamped - offset];
        if (prev && prev.complete && prev.naturalWidth) {
          drawImageCover(prev);
          return;
        }
        const next = images[clamped + offset];
        if (next && next.complete && next.naturalWidth) {
          drawImageCover(next);
          return;
        }
      }
    };

    const syncCanvasSize = () => {
      const rect = frameBoxEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      drawNearest(currentFrameIndex);
    };

    const ro = new ResizeObserver(syncCanvasSize);
    ro.observe(frameBoxEl);
    syncCanvasSize();

    const loadOrder = [];
    for (let i = 0; i < STORY_FRAME_COUNT; i += 4) loadOrder.push(i);
    for (let i = 0; i < STORY_FRAME_COUNT; i++) if (i % 4 !== 0) loadOrder.push(i);

    loadOrder.forEach(i => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        if (i === currentFrameIndex || i === 0) drawNearest(currentFrameIndex);
      };
      img.src = frameUrl(i);
      images[i] = img;
    });

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const playhead = { frame: 0 };
      gsap.to(playhead, {
        frame: STORY_FRAME_COUNT - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: storyEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const nextIdx = Math.round(playhead.frame);
          if (nextIdx !== currentFrameIndex) {
            currentFrameIndex = nextIdx;
            drawNearest(nextIdx);
          }
        },
      });

      if (ribbonEl) {
        const isTouchOrCompact = window.matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)').matches;
        const ribbonScrub = isTouchOrCompact ? true : 0.45;
        const rowA = ribbonEl.querySelector('.brand-ribbon-line.is-forward');
        const rowB = ribbonEl.querySelector('.brand-ribbon-line.is-reverse');
        const crest = ribbonEl.querySelector('.brand-ribbon-crest');

        if (crest) {
          gsap.fromTo(crest, { opacity: 0.25, scale: 0.96 }, {
            opacity: 1, scale: 1, ease: 'none',
            scrollTrigger: { trigger: ribbonEl, start: 'top 92%', end: 'top 52%', scrub: ribbonScrub },
          });
        }
        if (rowA) {
          gsap.fromTo(rowA, { xPercent: -7 }, {
            xPercent: 3, ease: 'none',
            scrollTrigger: { trigger: ribbonEl, start: 'top bottom', end: 'bottom top', scrub: ribbonScrub },
          });
        }
        if (rowB) {
          gsap.fromTo(rowB, { xPercent: 3 }, {
            xPercent: -7, ease: 'none',
            scrollTrigger: { trigger: ribbonEl, start: 'top bottom', end: 'bottom top', scrub: ribbonScrub },
          });
        }
      }

      if (statementEl) {
        const whiteMist = statementEl.querySelector('.statement-white-mist');
        const indexTag = statementEl.querySelector('.statement-index');
        const isTouchOrCompact = window.matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)').matches;
        const mistTrigger = {
          trigger: statementEl,
          start: 'bottom 88%',
          end: 'bottom 8%',
          scrub: isTouchOrCompact ? true : 0.3,
          invalidateOnRefresh: true,
        };
        if (whiteMist) {
          gsap.fromTo(whiteMist, { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: mistTrigger });
        }
        if (indexTag) {
          gsap.fromTo(indexTag, { color: '#aaaaaa' }, { color: '#5a564f', ease: 'none', scrollTrigger: mistTrigger });
        }
      }
    });

    mm.add('(max-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
      if (featureEl) {
        const head = featureEl.querySelector('.feature-head');
        const firstCard = featureEl.querySelector('.feature.large');
        const firstImg = firstCard?.querySelector('img');
        const secondCard = featureEl.querySelector('.feature.small');
        const secondImg = secondCard?.querySelector('img');

        if (head) {
          gsap.fromTo(head, { y: 22, opacity: 0.25 }, {
            y: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: featureEl, start: 'top 92%', end: 'top 56%', scrub: 0.45 },
          });
        }
        if (firstCard) {
          gsap.fromTo(firstCard, { x: '-18vw', opacity: 0.18 }, {
            x: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: firstCard, start: 'top 92%', end: 'center 56%', scrub: 0.5 },
          });
        }
        if (firstImg) {
          gsap.fromTo(firstImg, { scale: 1.09 }, {
            scale: 1, ease: 'none',
            scrollTrigger: { trigger: firstCard, start: 'top 92%', end: 'bottom 20%', scrub: 0.5 },
          });
        }
        if (secondCard) {
          gsap.fromTo(secondCard, { x: '18vw', opacity: 0.18 }, {
            x: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: secondCard, start: 'top 92%', end: 'center 58%', scrub: 0.5 },
          });
        }
        if (secondImg) {
          gsap.fromTo(secondImg, { scale: 1.09 }, {
            scale: 1, ease: 'none',
            scrollTrigger: { trigger: secondCard, start: 'top 92%', end: 'bottom 20%', scrub: 0.5 },
          });
        }
      }

      if (statementEl) {
        const photoWrap = statementEl.querySelector('.statement-photo');
        const photoImg = photoWrap?.querySelector('img');
        const copyCard = statementEl.querySelector('.statement-copy');
        const indexTag = statementEl.querySelector('.statement-index');

        if (photoWrap) {
          gsap.fromTo(photoWrap, { y: 28, opacity: 0.3 }, {
            y: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: statementEl, start: 'top 92%', end: 'center 60%', scrub: 0.5 },
          });
        }
        if (photoImg) {
          gsap.fromTo(photoImg, { scale: 1.12, yPercent: -4 }, {
            scale: 1, yPercent: 4, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          });
        }
        if (copyCard) {
          gsap.fromTo(copyCard, { y: 48, opacity: 0.2 }, {
            y: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: copyCard, start: 'top 94%', end: 'center 62%', scrub: 0.5 },
          });
        }
        if (indexTag) {
          gsap.fromTo(indexTag, { y: 14, opacity: 0.25 }, {
            y: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'center 80%', end: 'bottom 70%', scrub: 0.45 },
          });
        }
      }
    });

    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      if (featureEl) {
        const head = featureEl.querySelector('.feature-head');
        const firstCard = featureEl.querySelector('.feature.large');
        const firstImg = firstCard?.querySelector('img');
        const secondCard = featureEl.querySelector('.feature.small');
        const secondImg = secondCard?.querySelector('img');

        if (head) {
          gsap.fromTo(head, { y: 26, opacity: 0.25 }, {
            y: 0, opacity: 1, ease: 'power2.out',
            scrollTrigger: { trigger: featureEl, start: 'top 90%', end: 'top 52%', scrub: 0.45 },
          });
        }
        if (firstCard) {
          gsap.fromTo(firstCard, { y: 36, opacity: 0.35 }, {
            y: -24, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: featureEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (firstImg) {
          gsap.fromTo(firstImg, { yPercent: -5, scale: 1.09 }, {
            yPercent: 5, scale: 1, ease: 'none',
            scrollTrigger: { trigger: featureEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (secondCard) {
          gsap.fromTo(secondCard, { y: 74, opacity: 0.35 }, {
            y: -42, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: featureEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (secondImg) {
          gsap.fromTo(secondImg, { yPercent: 5, scale: 1.11 }, {
            yPercent: -5, scale: 1, ease: 'none',
            scrollTrigger: { trigger: featureEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
      }

      if (statementEl) {
        const photoWrap = statementEl.querySelector('.statement-photo');
        const photoImg = photoWrap?.querySelector('img');
        const copyCard = statementEl.querySelector('.statement-copy');
        const indexTag = statementEl.querySelector('.statement-index');

        if (photoWrap) {
          gsap.fromTo(photoWrap, { y: 34, opacity: 0.35 }, {
            y: -30, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (photoImg) {
          gsap.fromTo(photoImg, { yPercent: -6, scale: 1.12 }, {
            yPercent: 6, scale: 1.02, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (copyCard) {
          gsap.fromTo(copyCard, { y: 64, opacity: 0.35 }, {
            y: -24, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
        if (indexTag) {
          gsap.fromTo(indexTag, { y: 20, opacity: 0.3 }, {
            y: -16, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: statementEl, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
          });
        }
      }
    });

    return () => {
      cancelled = true;
      ro.disconnect();
      mm.revert();
    };
  }, []);

  return <>
    <div className="video-story" ref={storyRef}>
      <div className="video-track" aria-hidden="true">
        <div className="video-stage">
          <div className="video-frame" ref={frameBoxRef}>
            <img className="story-poster" src="/assets/frames/f_001.webp" alt="" />
            <canvas ref={canvasRef} className="story-canvas" />
          </div>
          <div className="video-scrim" />
        </div>
      </div>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow hero-brand-kicker"><span className="brand-a">A</span><em className="brand-n">’n</em><span className="brand-y">Y</span> <span className="brand-events">Events</span></span><h1>We make every<br /><em>celebration</em><br />special.</h1><p>From intimate gatherings to grand celebrations, we bring every detail together to create memorable experiences.</p><div className="hero-actions"><Link className="button button-gold hero-cta" to="/book"><span>Plan your event</span><b aria-hidden="true">↗</b></Link><Link className="text-link" to="/services">Explore our world <span>↓</span></Link></div></div>

        <div className="hero-bottom"><span></span></div>
      </section>
      <section className="intro-section story-intro">
        <div className="intro-aside"><span className="eyebrow gold">A DIFFERENT KIND OF GATHERING</span><span className="number">01</span></div>
        <div className="intro-main"><h2>Every occasion has<br />a feeling. <em>We shape</em><br /><em>the setting around it.</em></h2><div className="intro-lower"><p>A'nY EVENTS turns special moments into unforgettable experiences. Whether intimate or grand, the details come together from concept to execution.</p><Link className="under-link light" to="/about">Get to know us <span>↗</span></Link></div></div>
      </section>
    </div>
    <section className="feature-section" ref={featureRef}><div className="feature-head"><span className="eyebrow">MADE FOR THE MOMENT</span><Link className="under-link" to="/services">All services <span>↗</span></Link></div><div className="feature-grid"><Link to="/services?event=Engagements%20%26%20Weddings" className="feature large"><Photo src="/assets/floral-celebration.jpg" alt="Pastel flowers and golden sculptural details at a celebration" /><div><span>01 — THE GATHERING</span><h3>Weddings<br />&amp; engagements</h3></div></Link><Link to="/services?event=Birthday%20Party%20Celebrations" className="feature small"><Photo src="/assets/birthday-display.jpg" alt="Dramatic red and black birthday decor" /><div><span>02 — THE BIG DAY</span><h3>Birthday<br />celebrations</h3></div></Link></div></section>
    <section className="brand-ribbon" ref={ribbonRef} aria-label="A'nY Events craft and promise">
      <div className="brand-ribbon-crest">
        <span className="crest-rule" aria-hidden="true" />
        <p className="brand-ribbon-title">
          <span className="crest-gold">AN ELITE</span>
          <em className="crest-amp">&amp;</em>
          <span className="crest-white">ELEGANT</span>
          <i className="crest-dot" aria-hidden="true">·</i>
          <span className="crest-gold">HYDERABAD</span>
        </p>
        <span className="crest-rule" aria-hidden="true" />
      </div>
      <div className="brand-ribbon-stage">
        <div className="brand-ribbon-line is-forward">
          <span className="tone-white">THE ART OF</span>
          <i aria-hidden="true">✦</i>
          <em className="tone-gold">Extraordinary</em>
          <i aria-hidden="true">✦</i>
          <span className="tone-outline">Celebrations</span>
          <i aria-hidden="true">✦</i>
          <span className="tone-white">A'nY EVENTS</span>
        </div>
        <div className="brand-ribbon-line is-reverse">
          <span className="tone-outline">Dream It</span>
          <i aria-hidden="true">✦</i>
          <em className="tone-gold">We Plan It</em>
          <i aria-hidden="true">✦</i>
          <span className="tone-white">YOU ENJOY IT</span>
          <i aria-hidden="true">✦</i>
          <em className="tone-gold">Crafted With Grace</em>
        </div>
      </div>
    </section>
    <section className="statement-section" ref={statementRef}><div className="statement-photo"><Photo src="/assets/garden-stage.jpg" alt="Garden stage dressed with flowers and warm lights" /></div><div className="statement-copy"><span className="eyebrow gold">THE A'N Y APPROACH</span><h2>Details make<br />the <em>difference.</em></h2><p>Planning, decoration, flowers, lighting, sound, entertainment and catering—thoughtfully brought together for your celebration.</p><Link className="button button-outline" to="/difference">Discover our approach <b>↗</b></Link></div><span className="statement-index">A'N Y · 02</span><div className="statement-white-mist" aria-hidden="true" /></section>
    <GalleryPreview />
    <ReelsShowcase />
    <section className="service-strip ivory"><div className="service-strip-head"><span className="eyebrow">THE POSSIBILITIES</span><h2>One celebration.<br /><em>Many thoughtful details.</em></h2><Link className="under-link" to="/services">Explore all services <span>↗</span></Link></div><div className="service-list">{services.slice(0, 5).map((s, i) => <Link key={s.id} to={`/book?event=${encodeURIComponent(s.title)}`}><span>0{i + 1}</span><b>{s.title}</b><span>↗</span></Link>)}</div></section>
    <section className="quote-section"><span className="eyebrow gold">A NOTE ON WHAT MATTERS</span><h2>“The celebration<br />should feel like <em>yours.”</em></h2><p>That’s where the planning begins.</p><Link className="button button-gold" to="/book">Tell us what you’re imagining <b>↗</b></Link></section>
  </>;
}

function GalleryPreview() {
  const [selected, setSelected] = useState(null);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    const barEl = barRef.current;
    if (!sectionEl || !viewportEl || !trackEl) return;

    const getTravel = () => Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

    const syncTravel = () => {
      const travel = getTravel();
      sectionEl.style.setProperty('--gallery-travel', `${travel}px`);
      ScrollTrigger.refresh();
    };

    const ro = new ResizeObserver(syncTravel);
    ro.observe(viewportEl);
    ro.observe(trackEl);
    syncTravel();

    const headingEl = sectionEl.querySelector('.gallery-heading');
    const eyebrowEl = headingEl?.querySelector('.eyebrow');
    const titleEl = headingEl?.querySelector('h2');
    const accentEl = titleEl?.querySelector('em');
    const linkEl = headingEl?.querySelector('.under-link');
    const progressEl = sectionEl.querySelector('.gallery-progress');

    const isTouchOrCompact = window.matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)').matches;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const bgTrigger = {
        trigger: sectionEl,
        start: 'top 88%',
        end: 'top 8%',
        scrub: isTouchOrCompact ? true : 0.3,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(sectionEl, { backgroundColor: '#080808' }, { backgroundColor: '#ffffff', ease: 'none', scrollTrigger: bgTrigger });
      if (eyebrowEl) gsap.fromTo(eyebrowEl, { color: '#bcb5a4' }, { color: '#74716b', ease: 'none', scrollTrigger: bgTrigger });
      if (titleEl) gsap.fromTo(titleEl, { color: '#ffffff' }, { color: '#080808', ease: 'none', scrollTrigger: bgTrigger });
      if (accentEl) gsap.fromTo(accentEl, { color: '#e8d5a3' }, { color: '#9b8049', ease: 'none', scrollTrigger: bgTrigger });
      if (linkEl) gsap.fromTo(linkEl, { color: '#ffffff' }, { color: '#080808', ease: 'none', scrollTrigger: bgTrigger });
      if (progressEl) gsap.fromTo(progressEl, { backgroundColor: '#2c2a26' }, { backgroundColor: '#d5cdbe', ease: 'none', scrollTrigger: bgTrigger });

      gsap.fromTo(trackEl, { x: 0 }, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
          invalidateOnRefresh: true,
          onUpdate: self => {
            if (barEl) barEl.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
          },
        },
      });
    });

    return () => {
      ro.disconnect();
      mm.revert();
    };
  }, []);

  return <section className="gallery-preview" ref={sectionRef}>
    <div className="gallery-sticky">
      <div className="gallery-heading">
        <div><span className="eyebrow">A FEW CELEBRATION SETTINGS</span><h2>Scenes from<br /><em>the occasion.</em></h2></div>
        <Link className="under-link" to="/portfolio">View all photographs <span>↗</span></Link>
      </div>
      <div className="gallery-viewport" ref={viewportRef}>
        <div className="preview-pictures" ref={trackRef}>
          {gallery.map((item, i) => (
            <button key={item.id} onClick={() => setSelected(item)} className={`preview-img p${i % 3}`} aria-label={`View ${item.caption}`}>
              <Photo src={item.image} alt={item.alt} eager />
              <span><b>{item.category}</b><i>0{i + 1} ↗</i></span>
            </button>
          ))}
        </div>
      </div>
      <div className="gallery-progress" aria-hidden="true"><span ref={barRef} /></div>
    </div>
    {selected && <Lightbox item={selected} onClose={() => setSelected(null)} items={gallery} />}
  </section>;
}

function ReelsShowcase() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const videoRefs = useRef([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const gridEl = gridRef.current;
    if (!sectionEl) return;

    const videos = videoRefs.current.filter(Boolean);
    videos.forEach(video => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', 'true');
    });

    const playMuted = video => {
      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      if (video.paused) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => { });
      }
    };

    const mobileQuery = window.matchMedia('(max-width: 760px)');
    let rafId = 0;

    const syncPlayback = () => {
      rafId = 0;
      const vw = window.innerWidth || document.documentElement.clientWidth;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const isMobile = mobileQuery.matches;

      if (!isMobile) {
        const sr = sectionEl.getBoundingClientRect();
        const sectionVisible = sr.bottom > -220 && sr.top < vh + 220;
        videos.forEach(video => {
          if (sectionVisible) playMuted(video);
          else video.pause();
        });
        return;
      }

      videos.forEach(video => {
        const r = video.getBoundingClientRect();
        if (!r.width || !r.height) {
          video.pause();
          return;
        }
        const visX = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) / r.width;
        const visY = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / r.height;
        if (visX >= 0.55 && visY >= 0.35) {
          playMuted(video);
        } else {
          video.pause();
        }
      });
    };

    const scheduleSync = () => {
      if (!rafId) rafId = requestAnimationFrame(syncPlayback);
    };

    const io = new IntersectionObserver(scheduleSync, {
      rootMargin: '220px 0px',
      threshold: [0, 0.25, 0.5, 0.75],
    });

    io.observe(sectionEl);
    videos.forEach(video => io.observe(video));
    window.addEventListener('scroll', scheduleSync, { passive: true });
    gridEl?.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    syncPlayback();

    const mm = gsap.matchMedia();
    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      if (gridEl) {
        gsap.fromTo(
          gridEl,
          { y: 28, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top 90%',
              end: 'top 48%',
              scrub: 0.35,
            },
          },
        );
      }
    });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', scheduleSync);
      gridEl?.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      mm.revert();
    };
  }, []);

  const handleScrollReels = dir => {
    const gridEl = gridRef.current;
    if (!gridEl) return;
    const card = gridEl.querySelector('.reel-card');
    const step = card ? card.getBoundingClientRect().width + 28 : 360;
    gridEl.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return <section className="reels-section" ref={sectionRef}>
    <div className="reels-head">
      <div>
        <span className="eyebrow gold">CELEBRATIONS IN MOTION · {String(reels.length).padStart(2, '0')}</span>
        <h2>Moments caught <em>live</em><br />on our stages.</h2>
      </div>
      <div className="reels-head-note">
        <p>Walk-through reels filmed directly at A'nY EVENTS setups across Hyderabad.</p>
        <div className="reels-head-actions">
          <Link className="under-link" to="/book">Plan a setup like this <span>↗</span></Link>
          <div className="reels-nav" aria-label="Scroll celebration reels">
            <button type="button" onClick={() => handleScrollReels(-1)} aria-label="Scroll reels left">←</button>
            <button type="button" onClick={() => handleScrollReels(1)} aria-label="Scroll reels right">→</button>
          </div>
        </div>
      </div>
    </div>

    <div className="reels-grid" ref={gridRef}>
      {reels.map((item, i) => (
        <article key={item.id} className={`reel-card ${i === Math.floor(reels.length / 2) ? 'is-featured' : ''}`}>
          <Link to={`/book?event=${encodeURIComponent(item.serviceTitle)}`} className="reel-frame" aria-label={`${item.title} — enquire about ${item.serviceTitle}`}>
            <video
              ref={el => { videoRefs.current[i] = el; }}
              src={item.src}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={item.title}
            />
          </Link>
          <div className="reel-meta">
            <span className="eyebrow gold">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
            <Link className="under-link" to={`/book?event=${encodeURIComponent(item.serviceTitle)}`}>
              Enquire for this style <span>↗</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  </section>;
}

function About() {
  usePage('About Us');
  const pageRef = useRef(null);
  usePageScrollEffects(pageRef);
  return <div ref={pageRef}><PageIntro kicker="A'N Y EVENTS · OUR STORY" title={<>The feeling comes<br /><em>first.</em></>} lead="We bring event planning and celebration design together across Hyderabad, taking care of every detail from concept to execution." /><section className="about-image" data-scrub-media="true"><Photo src="/assets/wedding-stage.jpg" alt="An elegant celebration stage in ivory and gold" eager /><span className="image-caption">A celebration setting · supplied photograph</span></section><section className="about-editorial ivory" data-scrub-lift="true"><div className="editorial-side"><span className="eyebrow">OUR POINT OF VIEW</span></div><div><h2>Not just how it<br />looks. <em>How it feels.</em></h2><p>Every gathering starts with a reason to come together. We listen for what matters to you, then bring planning, decor and atmosphere into one considered experience.</p><p>From a joyful birthday to a grand wedding reception in Hyderabad, each occasion has its own character. The details—from the stage and flowers to the lighting, sound and catering—help give it shape.</p><Link className="under-link" to="/services">See what we can bring together <span>↗</span></Link></div></section><DifferenceBlock /><section className="closing-cta"><span className="eyebrow gold">YOUR OCCASION, YOUR WAY</span><h2>Let’s begin with<br /><em>what matters to you.</em></h2><Link className="button button-gold" to="/book">Plan your event <b>↗</b></Link></section></div>;
}

function Services() {
  usePage('Services');
  const location = useLocation();
  const lenis = useLenis();
  const stackRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('event');
    if (!requested) return;
    const idx = services.findIndex(s => s.title === requested);
    const sectionEl = stackRef.current;
    if (idx < 0 || !sectionEl) return;

    const timer = setTimeout(() => {
      const stickyEl = sectionEl.querySelector('.services-sticky');
      const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
      const stickyH = stickyEl ? stickyEl.offsetHeight : window.innerHeight;
      const scrollSpan = Math.max(0, sectionEl.offsetHeight - stickyH);
      const progress = services.length > 1 ? idx / (services.length - 1) : 0;
      const targetY = sectionTop + progress * scrollSpan;
      if (lenis) lenis.scrollTo(targetY);
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    }, 60);

    return () => clearTimeout(timer);
  }, [location.search, lenis]);

  useEffect(() => {
    const sectionEl = stackRef.current;
    const counterEl = counterRef.current;
    const barEl = barRef.current;
    if (!sectionEl) return;

    const stickyEl = sectionEl.querySelector('.services-sticky');
    const cards = gsap.utils.toArray('.service-card', sectionEl);
    if (!stickyEl || cards.length < 2) return;

    const total = cards.length;
    let lastActive = -1;
    const setActiveCard = idx => {
      if (idx === lastActive) return;
      lastActive = idx;
      if (counterEl) {
        counterEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
      cards.forEach((card, ci) => {
        card.style.pointerEvents = ci === idx ? 'auto' : 'none';
        card.setAttribute('aria-hidden', ci === idx ? 'false' : 'true');
      });
    };

    const isTouchOrCompact = window.matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)').matches;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, i) => {
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 155,
          y: 0,
          scale: i === 0 ? 1 : 1.01,
          opacity: 1,
        });
        const img = card.querySelector('.service-card-media img');
        if (img) gsap.set(img, { scale: i === 0 ? 1 : 1.09 });
      });
      setActiveCard(0);

      const depthStyles = [
        { y: 0, scale: 1, opacity: 1 },
        { y: -10, scale: 0.968, opacity: 0.96 },
        { y: -19, scale: 0.936, opacity: 0.88 },
        { y: -27, scale: 0.905, opacity: 0.72 },
        { y: -33, scale: 0.875, opacity: 0 },
      ];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${Math.max(1, sectionEl.offsetHeight - stickyEl.offsetHeight)}`,
          scrub: isTouchOrCompact ? true : 0.25,
          invalidateOnRefresh: true,
          onUpdate: self => {
            if (barEl) barEl.style.transform = `scaleX(${Math.max(0.06, self.progress)})`;
            const active = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
            setActiveCard(active);
          },
        },
      });

      for (let i = 1; i < cards.length; i += 1) {
        const step = i - 1;
        tl.to(cards[i], {
          yPercent: 0,
          scale: 1,
          duration: 1,
          ease: 'none',
        }, step);

        const img = cards[i].querySelector('.service-card-media img');
        if (img) {
          tl.to(img, { scale: 1, duration: 1, ease: 'none' }, step);
        }

        for (let k = Math.max(0, i - 4); k < i; k += 1) {
          const depth = Math.min(4, i - k);
          tl.to(cards[k], {
            ...depthStyles[depth],
            duration: 1,
            ease: 'none',
          }, step);
        }
      }
    });

    return () => mm.revert();
  }, []);

  return <>
    <PageIntro kicker="THOUGHTFUL FROM START TO FINISH" title={<>A place for<br /><em>every occasion.</em></>} lead="Explore the celebrations and event details A'nY EVENTS brings together under one roof in Hyderabad." />
    <section
      className="services-stack-section"
      ref={stackRef}
      style={{ '--services-steps': Math.max(1, services.length - 1) }}
    >
      <div className="services-sticky">
        <div className="services-stack-hint">
          <span className="eyebrow">SCROLL THROUGH OUR {services.length} CAPABILITIES</span>
          <span ref={counterRef}>01 / {String(services.length).padStart(2, '0')}</span>
        </div>
        <div className="services-progress" aria-hidden="true"><span ref={barRef} /></div>
        <div className="services-deck-viewport">
          <div className="services-stack">
            {services.map((s, i) => (
              <article
                id={s.id}
                key={s.id}
                className={`service-card ${i % 2 ? 'is-dark' : 'is-ivory'}`}
                style={{ zIndex: i + 1 }}
              >
                <Link to={`/book?event=${encodeURIComponent(s.title)}`} className="service-card-media">
                  <Photo src={s.image} alt={`${s.title}: supplied event photograph`} eager={i < 4} />
                  <span className="image-arrow">↗</span>
                </Link>
                <div className="service-card-body">
                  <span className="eyebrow">{String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')} · {s.category.toUpperCase()}</span>
                  <h2>{s.title}</h2>
                  <p>{s.description}</p>
                  <div className="service-card-actions">
                    <Link className={`under-link ${i % 2 ? 'light' : ''}`} to={`/book?event=${encodeURIComponent(s.title)}`}>
                      Enquire about this service <span>↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
    <section className="closing-cta stack-cover"><span className="eyebrow gold">NOT SURE WHERE TO BEGIN?</span><h2>Start with the<br /><em>occasion.</em></h2><Link className="button button-gold" to="/book">Tell us about it <b>↗</b></Link></section>
  </>;
}

function Lightbox({ item, items, onClose }) {
  const index = items.findIndex(x => x.id === item.id); const [current, setCurrent] = useState(index);
  const active = items[current];
  const lenis = useLenis();
  useEffect(() => { const key = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') setCurrent(n => (n + 1) % items.length); if (e.key === 'ArrowLeft') setCurrent(n => (n - 1 + items.length) % items.length) }; window.addEventListener('keydown', key); document.body.style.overflow = 'hidden'; lenis?.stop(); return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; lenis?.start() } }, [items.length, onClose, lenis]);
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={onClose}><button className="lightbox-close" onClick={onClose} aria-label="Close image">×</button><button className="lightbox-prev" onClick={e => { e.stopPropagation(); setCurrent(n => (n - 1 + items.length) % items.length) }} aria-label="Previous image">←</button><figure onClick={e => e.stopPropagation()}><Photo src={active.image} alt={active.alt} /><figcaption>{active.caption}<span>{current + 1} / {items.length}</span></figcaption></figure><button className="lightbox-next" onClick={e => { e.stopPropagation(); setCurrent(n => (n + 1) % items.length) }} aria-label="Next image">→</button></div>;
}

function Portfolio() {
  usePage('Our Work');
  const gridRef = useRef(null);
  const filters = ['All', 'Weddings', 'Birthdays', 'Engagements', 'Haldi & Mehendi', 'Decorations', 'Floral & Stage']; const [filter, setFilter] = useState('All'); const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => filter === 'All' ? gallery : gallery.filter(x => x.category === filter), [filter]);

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const cards = gsap.utils.toArray('.portfolio-item', gridEl);
    if (!cards.length) return;

    const isTouchOrCompact = window.matchMedia('(max-width: 760px), (hover: none), (pointer: coarse)').matches;
    const scrubVal = isTouchOrCompact ? true : 0.35;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, i) => {
        const isLeft = i % 2 === 0;
        const img = card.querySelector('img');

        gsap.fromTo(
          card,
          {
            x: isTouchOrCompact ? (isLeft ? -16 : 16) : (isLeft ? -22 : 22),
            y: isLeft ? 40 : 62,
            scale: 0.92,
            opacity: 0.25,
          },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 54%',
              scrub: scrubVal,
              invalidateOnRefresh: true,
            },
          },
        );

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.13 },
            {
              yPercent: 8,
              scale: 1.01,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: scrubVal,
                invalidateOnRefresh: true,
              },
            },
          );
        }
      });
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [filter, filtered.length]);

  return <div><PageIntro kicker="A VISUAL JOURNAL" title={<>Settings for<br /><em>celebrating.</em></>} lead="A selection of supplied event photographs showcasing our stage installations, floral artistry, and birthday setups." /><section className="portfolio-section"><div className="filter-row" role="group" aria-label="Filter photographs">{filters.map(x => <button key={x} onClick={() => setFilter(x)} className={filter === x ? 'selected' : ''} aria-pressed={filter === x}>{x}</button>)}</div><div className="portfolio-grid" ref={gridRef}>{filtered.map((item, i) => <button key={item.id} className={`portfolio-item item-${i % 4}`} onClick={() => setSelected(item)} aria-label={`Open ${item.caption}`}><Photo src={item.image} alt={item.alt} /><span><b>{item.category}</b><i>↗</i></span></button>)}</div>{filtered.length === 0 && <p className="empty-state">No supplied photographs in this category yet — reach out on Instagram {business.socials.instagramHandle} for recent setups.</p>}<p className="portfolio-note">More celebration reels and setups are shared regularly on Instagram <a href={business.socials.instagram} target="_blank" rel="noopener noreferrer">{business.socials.instagramHandle}</a>.</p></section>{selected && <Lightbox item={selected} items={filtered} onClose={() => setSelected(null)} />}</div>;
}

function DifferenceBlock() {
  const points = [['01', 'One considered plan', 'Coordinate event planning and the details of the day around your occasion.'], ['02', 'A setting with character', 'Bring theme, stage decoration and floral design into the visual story.'], ['03', 'The atmosphere around it', 'Consider lighting, sound, entertainment and food catering as part of the experience.']];
  return <section className="difference-block"><div className="difference-heading"><span className="eyebrow">OUR DIFFERENCE</span><h2>Many moving parts.<br /><em>One thoughtful whole.</em></h2></div><div className="difference-points">{points.map(([n, title, body]) => <Reveal key={n} className="difference-point"><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div><b>↗</b></Reveal>)}</div></section>;
}

function Difference() {
  usePage('Our Difference');
  const pageRef = useRef(null);
  usePageScrollEffects(pageRef);
  return <div ref={pageRef}><PageIntro kicker="A'N Y EVENTS · OUR APPROACH" title={<>Considered in<br /><em>every detail.</em></>} lead="An event brings many elements together. We help coordinate the planning, setting and atmosphere around what you want the occasion to feel like." /><DifferenceBlock /><section className="difference-image" data-scrub-media="true"><Photo src="/assets/floral-celebration.jpg" alt="Floral celebration installation with layered pastel details" /><div><span className="eyebrow gold">THE DETAILS, IN HARMONY</span><h2>One occasion.<br /><em>All the pieces.</em></h2></div></section><section className="closing-cta"><span className="eyebrow gold">LET’S TALK ABOUT YOUR PLANS</span><h2>Your occasion<br /><em>starts here.</em></h2><Link className="button button-gold" to="/book">Plan your event <b>↗</b></Link></section></div>;
}

function Testimonials() {
  usePage('Testimonials');
  const pageRef = useRef(null);
  usePageScrollEffects(pageRef);
  return <div ref={pageRef}>
    <PageIntro
      kicker="VERIFIED GOOGLE MAPS REVIEWS"
      title={<>Trusted by<br /><em>our hosts.</em></>}
      lead={`Rated ${business.googleRating.toFixed(1)} out of 5 stars across ${business.googleReviewCount} verified customer reviews on Google Maps for ${business.googleName}.`}
    />
    <section className="testimonials-section">
      <div className="rating-summary" data-scrub-lift="true">
        <div className="rating-score">
          <strong>{business.googleRating.toFixed(1)}</strong>
          <div>
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <p>{business.googleReviewCount} Verified Google Maps Reviews · {business.googleName}</p>
          </div>
        </div>
        <a className="button button-gold" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
          View on Google Maps <b>↗</b>
        </a>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((review, index) => (
          <Reveal key={review.id} className={`review-card ${index === 0 ? 'featured' : ''}`}>
            <div className="review-head">
              <span className="stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}</span>
              <span className="review-date">{review.date}</span>
            </div>
            <blockquote className={review.ratingOnly ? 'is-muted' : ''}>
              {review.ratingOnly ? review.text : `“${review.text}”`}
            </blockquote>
            <div className="review-author">
              <div>
                <strong>{review.author}</strong>
                <span>{review.meta}</span>
              </div>
              <span className="review-source">{review.source}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
    <section className="closing-cta">
      <span className="eyebrow gold">PLAN YOUR CELEBRATION WITH US</span>
      <h2>Ready to create<br /><em>your moment?</em></h2>
      <Link className="button button-gold" to="/book">Book your event <b>↗</b></Link>
    </section>
  </div>;
}

function Booking() {
  usePage('Book Your Event');
  const location = useLocation();
  const initialEvent = new URLSearchParams(location.search).get('event') || location.state?.event || '';
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [form, setForm] = useState({
    name: location.state?.name || '',
    phone: location.state?.phone || '',
    email: '',
    event: initialEvent,
    date: '',
    venue: '',
    guests: '',
    budget: '',
    priorities: [],
    requirements: location.state?.requirements || '',
  });

  useEffect(() => {
    if (initialEvent) setForm(f => ({ ...f, event: initialEvent }));
  }, [initialEvent]);

  const update = e => {
    const { name, value } = e.target;
    setForm(current => ({ ...current, [name]: value }));
  };

  const togglePriority = label => {
    setForm(current => {
      const exists = current.priorities.includes(label);
      return {
        ...current,
        priorities: exists ? current.priorities.filter(p => p !== label) : [...current.priorities, label],
      };
    });
  };

  const today = (() => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 10);
  })();

  const validateStep = targetStep => {
    if (targetStep === 0) {
      if (form.name.trim().length < 2) return 'Please enter your name.';
      if (!/^[+\d][\d\s().-]{7,18}$/.test(form.phone.trim())) return 'Please enter a valid phone number.';
      if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Please check your email address.';
    }
    if (targetStep === 1) {
      if (!form.event) return 'Please choose an event type.';
      if (!form.date) return 'Please choose a preferred date.';
      if (form.date < today) return 'Choose today or a future date.';
      if (!form.venue.trim()) return 'Please enter the event location or Hyderabad area.';
      if (!form.guests || Number(form.guests) < 1) return 'Please enter an approximate guest count.';
    }
    if (targetStep === 2) {
      if (!form.budget) return 'Please select an estimated budget tier based on your priority.';
    }
    return '';
  };

  const next = () => {
    const issue = validateStep(step);
    if (issue) { setError(issue); return; }
    setError('');
    setStep(step + 1);
  };

  const createEnquiryMessage = () => [
    "Hello A'nY EVENTS Team,",
    '',
    'I would like to enquire about booking an event:',
    '',
    '*Client Details*',
    `• Name: ${form.name.trim()}`,
    `• Mobile / WhatsApp: ${form.phone.trim()}`,
    `• Email: ${form.email.trim() || 'Not provided'}`,
    '',
    '*Event Details*',
    `• Event Type: ${form.event}`,
    `• Preferred Date: ${form.date}`,
    `• Approx. Guests: ${form.guests}`,
    `• Venue / Area: ${form.venue.trim()}`,
    '',
    '*Budget & Priorities*',
    `• Estimated Budget: ${form.budget}`,
    `• Top Priorities: ${form.priorities.length ? form.priorities.join(', ') : 'Full planner guidance'}`,
    `• Requirements: ${form.requirements.trim() || 'None specified'}`,
    '',
    'Please share availability and next steps. Thank you!',
  ].join('\n');

  const submit = e => {
    e.preventDefault();
    for (let s = 0; s <= 2; s++) {
      const issue = validateStep(s);
      if (issue) {
        if (s !== step) setStep(s);
        setError(issue);
        return;
      }
    }

    setError('');
    const message = createEnquiryMessage();
    const url = buildWhatsAppUrl(message, business.whatsapp);
    setWhatsappUrl(url);
    setStatus('success');

    if (business.enquiryEndpoint) {
      fetch(business.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      }).catch(() => { });
    }

    openWhatsAppRedirect(url);
  };

  return <>
    <PageIntro kicker="A GOOD CELEBRATION STARTS WITH A CONVERSATION" title={<>Tell us what<br /><em>you’re imagining.</em></>} lead="Share your celebration details below. Clicking Send enquiry opens WhatsApp directly with our Hyderabad planning team." />
    <section className="booking-wrap">
      <div className="booking-aside">
        <span className="eyebrow">EVENT ENQUIRY</span>
        <p>Dream it, we plan it, you enjoy it. Choose your priorities and budget tier so we can tailor the right setup.</p>
        <div className="booking-direct-card">
          <span className="eyebrow gold">OFFICIAL NUMBERS</span>
          <a href={`tel:+${business.phoneRaw}`}>Official: {business.phone}</a>
          <a href={`tel:+${business.partnerPhoneRaw}`}>Partner: {business.partnerPhone}</a>
          <span>{business.hours}</span>
        </div>
        <div className="step-label">0{Math.min(step + 1, 3)} <span>/ 03</span></div>
      </div>

      <form className="booking-form" onSubmit={submit} noValidate>
        {status === 'success' ? (
          <div className="form-result">
            <span className="eyebrow gold">WHATSAPP ENQUIRY READY</span>
            <h2>Thank you, {form.name.trim().split(' ')[0]}.</h2>
            <p>Redirecting to WhatsApp chat with {business.googleName} ({business.phone}) using your pre-filled enquiry template. If WhatsApp did not open automatically, tap below:</p>
            <div className="form-result-actions">
              <a className="button button-gold" href={whatsappUrl}>Open WhatsApp Chat <b>↗</b></a>
              <a className="button button-outline" href={buildWhatsAppUrl(createEnquiryMessage(), business.partnerPhoneRaw)}>Message Partner ({business.partnerPhone}) <b>↗</b></a>
            </div>
            <button type="button" className="text-button" onClick={() => { setStatus('idle'); setStep(0); }}>← Edit or submit another enquiry</button>
          </div>
        ) : <>
          <div className="progress"><span style={{ width: `${(step + 1) * 33.33}%` }}></span></div>
          {step === 0 && (
            <div className="form-step">
              <span className="eyebrow">01 · YOUR DETAILS</span>
              <h2>Who are we<br /><em>celebrating with?</em></h2>
              <label>Full name<input autoComplete="name" name="name" value={form.name} onChange={update} placeholder="Your name" required /></label>
              <div className="form-two">
                <label>Mobile / WhatsApp number<input autoComplete="tel" type="tel" name="phone" value={form.phone} onChange={update} placeholder="+91 …" required /></label>
                <label>Email <small>optional</small><input autoComplete="email" type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="form-step">
              <span className="eyebrow">02 · THE OCCASION</span>
              <h2>Let’s picture<br /><em>the day.</em></h2>
              <label>Event type<select name="event" value={form.event} onChange={update} required><option value="">Choose an occasion</option>{services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}</select></label>
              <div className="form-two">
                <label>Preferred date<input type="date" min={today} name="date" value={form.date} onChange={update} onInput={update} required /></label>
                <label>Approx. guests<input type="number" min="1" name="guests" value={form.guests} onChange={update} placeholder="e.g. 150" required /></label>
              </div>
              <label>Event location / venue<input name="venue" value={form.venue} onChange={update} placeholder="Area or function hall in Hyderabad (e.g. Toli Chowki, Banjara Hills)" required /></label>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <span className="eyebrow">03 · BUDGET &amp; PRIORITIES</span>
              <h2>Prioritise what<br /><em>matters most.</em></h2>
              <div className="priority-group">
                <span className="priority-heading">YOUR TOP PRIORITIES <small>select any that apply</small></span>
                <div className="priority-chips">
                  {priorityOptions.map(option => {
                    const active = form.priorities.includes(option);
                    return (
                      <button
                        type="button"
                        key={option}
                        onClick={() => togglePriority(option)}
                        className={`priority-chip ${active ? 'selected' : ''}`}
                        aria-pressed={active}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
              <label>
                Estimated budget (select by priority)
                <select name="budget" value={form.budget} onChange={update} required>
                  <option value="">Choose budget tier by priority</option>
                  {budgetOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </label>
              <label>Requirements or special requests<textarea rows="4" name="requirements" value={form.requirements} onChange={update} placeholder="Share colour palette, theme, stage size, catering needs or questions…" /></label>
              <p className="whatsapp-hint">Clicking <strong>Send enquiry</strong> redirects to WhatsApp ({business.phone}) with this enquiry pre-filled.</p>
            </div>
          )}

          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            {step > 0 ? <button type="button" className="text-button" onClick={() => { setStep(step - 1); setError(''); }}>← Previous</button> : <span />}
            {step < 2 ? <button type="button" className="button button-gold" onClick={next}>Continue <b>↗</b></button> : <button type="submit" className="button button-gold">Send enquiry on WhatsApp <b>↗</b></button>}
          </div>
        </>}
      </form>
    </section>
    <p className="privacy-note">Enquiries sent from this page open a direct WhatsApp conversation with {business.googleName} ({business.phone}) — Al Hasnath Colony, Toli Chowki, Hyderabad.</p>
  </>;
}

function Contact() {
  usePage('Contact Us');
  const navigate = useNavigate();
  const [quick, setQuick] = useState({ name: '', phone: '', occasion: '', message: '' });
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState('');

  const updateQuick = e => {
    const { name, value } = e.target;
    setQuick(prev => ({ ...prev, [name]: value }));
  };

  const sendQuickNote = e => {
    e.preventDefault();
    if (quick.name.trim().length < 2) { setError('Please enter your name.'); return; }
    if (!/^[+\d][\d\s().-]{7,18}$/.test(quick.phone.trim())) { setError('Please enter a valid mobile or WhatsApp number.'); return; }
    if (quick.message.trim().length < 4) { setError('Please write a quick note or question.'); return; }

    setError('');
    const template = [
      "Hello A'nY EVENTS Team,",
      '',
      'Quick Contact Note:',
      `• Name: ${quick.name.trim()}`,
      `• Phone: ${quick.phone.trim()}`,
      quick.occasion ? `• Occasion: ${quick.occasion}` : null,
      `• Message: ${quick.message.trim()}`,
    ].filter(Boolean).join('\n');

    const url = buildWhatsAppUrl(template, business.whatsapp);
    setSentUrl(url);
    openWhatsAppRedirect(url);
  };

  const goToBookingForm = () => {
    navigate('/book', {
      state: {
        name: quick.name,
        phone: quick.phone,
        event: quick.occasion,
        requirements: quick.message,
      },
    });
  };

  return <>
    <PageIntro
      kicker="A'N Y EVENTS · GET IN TOUCH"
      title={<>Let’s talk about<br /><em>your occasion.</em></>}
      lead="Visit us in Al Hasnath Colony, Toli Chowki, call our planning desk directly, or send us a quick note below."
    />

    <section className="contact-layout">
      <div className="contact-note">
        <span className="eyebrow">SEND US A QUICK NOTE</span>
        <h2>A few words<br />can start <em>it all.</em></h2>
        <p>Have a quick question about dates, decor packages, or availability? Send us a quick WhatsApp message or open our full multi-step event booking form.</p>

        <form className="quick-note-form" onSubmit={sendQuickNote} noValidate>
          <div className="quick-two">
            <label>
              Your name
              <input name="name" value={quick.name} onChange={updateQuick} placeholder="Full name" required />
            </label>
            <label>
              Mobile / WhatsApp
              <input type="tel" name="phone" value={quick.phone} onChange={updateQuick} placeholder="+91 …" required />
            </label>
          </div>
          <label>
            Occasion <small>(optional)</small>
            <select name="occasion" value={quick.occasion} onChange={updateQuick}>
              <option value="">Select occasion if known</option>
              {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
            </select>
          </label>
          <label>
            Quick note
            <textarea rows="3" name="message" value={quick.message} onChange={updateQuick} placeholder="Share your date, area in Hyderabad, or question…" required />
          </label>

          {error && <p className="form-error" role="alert">{error}</p>}
          {sentUrl && (
            <p className="form-notice quick-sent" role="status">
              Quick note prepared for WhatsApp ({business.phone}).{' '}
              <a href={sentUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again ↗</a>
            </p>
          )}

          <div className="quick-actions">
            <button type="submit" className="button button-gold">Send message <b>↗</b></button>
            <button type="button" className="button button-dark-outline" onClick={goToBookingForm}>Full event booking form <b>→</b></button>
          </div>
        </form>
      </div>

      <div className="contact-details">
        <div>
          <span className="eyebrow">OFFICIAL PHONE &amp; PARTNER CONTACT</span>
          <p><a href={`tel:+${business.phoneRaw}`}>{business.phone}</a> <small className="inline-badge">Official · WhatsApp</small></p>
          <p><a href={`tel:+${business.partnerPhoneRaw}`}>{business.partnerPhone}</a> <small className="inline-badge">Partner</small></p>
          <small>Call or message daily between {business.hours}.</small>
        </div>

        <div>
          <span className="eyebrow">EMAIL</span>
          <p><a href={`mailto:${business.email}`}>{business.email}</a></p>
          <small>Send venue layouts, inspiration boards, or detailed proposals anytime.</small>
        </div>

        <div>
          <span className="eyebrow">ADDRESS · HYDERABAD</span>
          <p>{business.address}</p>
          <small>Plus Code: {business.plusCode} · {business.bio}</small>
          <a className="under-link contact-inline-link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
            Open pin in Google Maps <span>↗</span>
          </a>
        </div>

        <div>
          <span className="eyebrow">SOCIAL CHANNELS</span>
          <div className="contact-social-links">
            <a href={business.socials.instagram} target="_blank" rel="noopener noreferrer">Instagram · {business.socials.instagramHandle} ↗</a>
            <a href={business.socials.youtube} target="_blank" rel="noopener noreferrer">YouTube · {business.socials.youtubeHandle} ↗</a>
          </div>
          <small>Follow recent stage setups, wedding highlights, and reels across Hyderabad.</small>
        </div>
      </div>
    </section>

    <section className="contact-map-section">
      <div className="contact-map-head">
        <div>
          <span className="eyebrow">GOOGLE MAPS LOCATION</span>
          <h2>Al Hasnath Colony,<br /><em>Toli Chowki.</em></h2>
        </div>
        <a className="under-link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
          Get directions on Google Maps <span>↗</span>
        </a>
      </div>
      <div className="map-frame" data-lenis-prevent>
        <iframe
          title="A'nY Event planner location on Google Maps"
          src={business.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>

    <section className="contact-bottom">
      <span className="eyebrow gold">READY WHEN YOU ARE</span>
      <h2>Let’s make it<br /><em>yours.</em></h2>
      <Link className="under-link light" to="/book">Begin an event enquiry <span>↗</span></Link>
    </section>
  </>;
}

function NotFound() { usePage('Page not found'); return <section className="not-found"><span className="eyebrow">404 · NOT ON THE GUEST LIST</span><h1>Let’s find<br /><em>our way back.</em></h1><Link className="button button-gold" to="/">Return home <b>↗</b></Link></section>; }

export default function App() {
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return <ReactLenis
    root
    autoRaf={false}
    options={{
      lerp: reducedMotion ? 1 : 0.085,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 1.15,
      syncTouch: false,
      anchors: true,
      prevent: node => Boolean(node.closest('iframe, [data-lenis-prevent]')),
    }}
  >
    <LenisGsapBridge />
    <Header />
    <main className="page-main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/difference" element={<Difference />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer />
  </ReactLenis>;
}
