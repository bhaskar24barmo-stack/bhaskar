/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";
import { ReelScene3D } from "@/components/ReelScene3D";

gsap.registerPlugin(ScrollTrigger);

const WORDS = {
  developer: "DEVELOPER",
  portfolio: "PORTFOLIO",
} as const;

type WordKey = keyof typeof WORDS;

const SKILLS = [
  "Kotlin",
  "Android",
  "Jetpack Compose",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "React",
  "Python",
  "Three.js & WebXR",
  "MediaPipe & OpenGL ES",
];

const SERVICES_SHORT = [
  { title: "Business Websites & Landing Pages", timeline: "1–3 wk" },
  { title: "AI Chatbots & Support Automation", timeline: "1–2 wk" },
  { title: "Custom Mobile Applications", timeline: "3–6 wk" },
  { title: "SaaS MVP Development", timeline: "3–6 wk" },
  { title: "Workflow Automation", timeline: "1–3 wk" },
  { title: "AI Internal Business Tools", timeline: "2–4 wk" },
];

const ABOUT_STORY =
  "I'm Bhaskar Reddy, an AI Builder, App Developer, and founder of BARMO. I build voice-first Android companions like Flowba, private spaces like ONLYUS, WebXR shooters like BARMO AR, native mixed reality in BARMO VR, and practical software for businesses.";

const HIGHLIGHT_WORDS = new Set(["BARMO.", "Flowba,", "ONLYUS,", "BARMO"]);

const CONTINENT_BLOCKS: [number, number, number, number][] = [
  [90, 75, 190, 125],
  [140, 125, 225, 180],
  [200, 180, 245, 225],
  [245, 245, 325, 315],
  [260, 315, 305, 405],
  [435, 80, 540, 145],
  [445, 165, 560, 245],
  [475, 245, 550, 360],
  [555, 70, 820, 190],
  [600, 190, 770, 255],
  [645, 255, 695, 290],
  [765, 305, 875, 385],
];

function SplitHeading({
  text,
  accentWord,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  accentWord?: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  const tokens = text.split(" ");
  return (
    <Tag className={`reveal-heading ${className}`}>
      {tokens.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`}>
          <span
            className={`inline-block whitespace-nowrap ${
              accentWord && word === accentWord ? "text-[#FF3B30]" : ""
            }`}
          >
            {word.split("").map((ch, cIdx) => (
              <span key={`${cIdx}-${ch}`} className="split-wrap">
                <span className="split-char">{ch}</span>
              </span>
            ))}
          </span>
          {wIdx < tokens.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

export function ReelHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const backWordRef = useRef<HTMLHeadingElement>(null);
  const frontWordRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const mapStageRef = useRef<HTMLDivElement>(null);
  const workTrackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const motionSectionRef = useRef<HTMLElement>(null);
  const motionDeviceRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoProgressRef = useRef<HTMLDivElement>(null);
  const videoPctRef = useRef<HTMLSpanElement>(null);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLSpanElement>(null);

  const [activeWordKey, setActiveWordKey] = useState<WordKey>("developer");
  const [displayWord, setDisplayWord] = useState<string>(WORDS.developer);
  const [isFlipping, setIsFlipping] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [meMissing, setMeMissing] = useState(false);
  const [aboutFallback, setAboutFallback] = useState(false);
  const [onlyusFallback, setOnlyusFallback] = useState(false);
  const [activeWorkSlide, setActiveWorkSlide] = useState(0);
  const [videoScrubMode, setVideoScrubMode] = useState(true);
  const videoScrubRef = useRef(true);

  const scrollWorkTo = (index: number) => {
    const el = workTrackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(3, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
      setActiveWorkSlide(clamped);
    }
  };

  const onWorkScroll = () => {
    const el = workTrackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.86;
    if (step > 0) {
      setActiveWorkSlide(Math.max(0, Math.min(3, Math.round(el.scrollLeft / step))));
    }
  };

  const worldDots = useMemo(() => {
    const dots: { x: number; y: number }[] = [];
    for (let x = 20; x <= 980; x += 14) {
      for (let y = 20; y <= 460; y += 14) {
        const inside = CONTINENT_BLOCKS.some(
          ([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2
        );
        if (inside) dots.push({ x, y });
      }
    }
    return dots;
  }, []);

  const aboutWords = useMemo(() => ABOUT_STORY.trim().split(/\s+/), []);

  const handleCharEnter = (idx: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bEl = backWordRef.current?.querySelector<HTMLElement>(
      `[data-char-idx="${idx}"] .hero-letter`
    );
    const fEl = frontWordRef.current?.querySelector<HTMLElement>(
      `[data-char-idx="${idx}"] .hero-letter`
    );
    [bEl, fEl].forEach((el) => el?.classList.add("is-hot"));
    gsap.to([bEl, fEl].filter(Boolean), {
      y: -20,
      rotationX: -14,
      scale: 1.07,
      duration: 0.25,
      ease: "power3.out",
    });
  };

  const handleCharLeave = (idx: number) => {
    const bEl = backWordRef.current?.querySelector<HTMLElement>(
      `[data-char-idx="${idx}"] .hero-letter`
    );
    const fEl = frontWordRef.current?.querySelector<HTMLElement>(
      `[data-char-idx="${idx}"] .hero-letter`
    );
    [bEl, fEl].forEach((el) => el?.classList.remove("is-hot"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.to([bEl, fEl].filter(Boolean), {
      y: 0,
      rotationX: 0,
      scale: 1,
      duration: 0.4,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const switchHeroWord = (targetKey: WordKey) => {
    if (targetKey === activeWordKey || isFlipping) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nextWord = WORDS[targetKey];
    setActiveWordKey(targetKey);

    if (reduced) {
      setDisplayWord(nextWord);
      return;
    }

    setIsFlipping(true);
    const bChars = backWordRef.current?.querySelectorAll<HTMLElement>(".hero-letter");
    const fChars = frontWordRef.current?.querySelectorAll<HTMLElement>(".hero-letter");
    if (!bChars || !fChars) {
      setDisplayWord(nextWord);
      setIsFlipping(false);
      return;
    }

    bChars.forEach((bChar, i) => {
      const fChar = fChars[i];
      const pair = [bChar, fChar].filter(Boolean);
      gsap.to(pair, {
        rotateX: 90,
        y: -18,
        opacity: 0,
        duration: 0.22,
        delay: i * 0.035,
        ease: "power2.in",
        onComplete: () => {
          pair.forEach((el) => {
            el.textContent = nextWord[i];
          });
          gsap.fromTo(
            pair,
            { rotateX: -90, y: 18, opacity: 0 },
            {
              rotateX: 0,
              y: 0,
              opacity: 1,
              duration: 0.3,
              ease: "back.out(1.4)",
              onComplete: () => {
                if (i === bChars.length - 1) {
                  setDisplayWord(nextWord);
                  setIsFlipping(false);
                }
              },
            }
          );
        },
      });
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPreloaderDone(true);
      root
        .querySelectorAll<HTMLElement>(".scrub-word")
        .forEach((w) => (w.style.opacity = "1"));
      return;
    }

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const runHeroEntrance = () => {
        if (backWordRef.current) {
          gsap.fromTo(
            backWordRef.current.querySelectorAll(".hero-letter"),
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.035,
              ease: "power4.out",
            }
          );
        }
        if (frontWordRef.current) {
          gsap.fromTo(
            frontWordRef.current.querySelectorAll(".hero-letter"),
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.035,
              ease: "power4.out",
            }
          );
        }
        gsap.fromTo(
          ".hero-float-pill",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            delay: 0.25,
            ease: "power3.out",
          }
        );
      };

      const counter = { val: 0 };
      gsap.to(counter, {
        val: 100,
        duration: 0.95,
        ease: "power2.inOut",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(counter.val)).padStart(
              2,
              "0"
            );
          }
        },
        onComplete: () => {
          if (preloaderRef.current) {
            gsap.to(preloaderRef.current, {
              yPercent: -100,
              duration: 0.8,
              ease: "power4.inOut",
              onStart: runHeroEntrance,
              onComplete: () => setPreloaderDone(true),
            });
          } else {
            setPreloaderDone(true);
          }
        },
      });

      if (marqueeRef.current) {
        const marqueeTween = gsap.to(marqueeRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 18,
          ease: "none",
        });

        let skewResetTimeout: ReturnType<typeof setTimeout>;
        ScrollTrigger.create({
          onUpdate: (self) => {
            const vel = Math.max(-10, Math.min(10, self.getVelocity() / 240));
            if (marqueeRef.current) {
              gsap.to(marqueeRef.current, {
                skewX: -vel,
                duration: 0.25,
                ease: "power2.out",
                overwrite: "auto",
              });
            }
            gsap.to(marqueeTween, {
              timeScale: 1 + Math.min(2.2, Math.abs(vel) * 0.22),
              duration: 0.2,
              overwrite: "auto",
            });
            clearTimeout(skewResetTimeout);
            skewResetTimeout = setTimeout(() => {
              if (marqueeRef.current) {
                gsap.to(marqueeRef.current, {
                  skewX: 0,
                  duration: 0.45,
                  ease: "elastic.out(1, 0.5)",
                });
              }
              gsap.to(marqueeTween, { timeScale: 1, duration: 0.45 });
            }, 120);
          },
        });
      }

      if (cubeRef.current) {
        gsap.to(cubeRef.current, {
          rotateX: 336,
          rotateY: 752,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
          },
        });
      }

      if (motionSectionRef.current && motionDeviceRef.current) {
        gsap.fromTo(
          motionDeviceRef.current,
          {
            rotateY: -14,
            rotateX: 10,
            scale: 0.9,
            y: 36,
            transformPerspective: 1200,
          },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: motionSectionRef.current,
              start: "top 88%",
              end: "center center",
              scrub: 0.6,
            },
          }
        );

        let rafPending = false;
        ScrollTrigger.create({
          trigger: motionSectionRef.current,
          start: "top 85%",
          end: "bottom 15%",
          onUpdate: (self) => {
            if (videoProgressRef.current) {
              videoProgressRef.current.style.transform = `scaleX(${self.progress.toFixed(3)})`;
            }
            if (videoPctRef.current) {
              videoPctRef.current.textContent = String(
                Math.round(self.progress * 100)
              ).padStart(2, "0");
            }
            const vid = videoRef.current;
            if (!vid || !videoScrubRef.current) return;
            if (
              vid.readyState >= 1 &&
              Number.isFinite(vid.duration) &&
              vid.duration > 0
            ) {
              if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(() => {
                  rafPending = false;
                  vid.currentTime = self.progress * vid.duration;
                });
              }
            }
          },
        });
      }

      gsap.to(".work-col-offset", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: "#work",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.fromTo(
        ".lets-talk-3d",
        { scale: 0.9, y: 36, opacity: 0.4 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 88%",
            end: "top 45%",
            scrub: 0.6,
          },
        }
      );

      gsap.to(".scrub-word", {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: "#about-scrub-text",
          start: "top 82%",
          end: "bottom 42%",
          scrub: 0.6,
        },
      });

      gsap.to("#about-parallax-img", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".skill-pill", {
        y: 20,
        opacity: 0,
        scale: 0.92,
        stagger: 0.05,
        duration: 0.5,
        ease: "back.out(1.6)",
        scrollTrigger: {
          trigger: "#skills-pills",
          start: "top 86%",
          once: true,
        },
      });

      root.querySelectorAll<HTMLElement>(".reveal-heading").forEach((heading) => {
        const chars = heading.querySelectorAll(".split-char");
        gsap.from(chars, {
          yPercent: 115,
          opacity: 0,
          stagger: 0.025,
          duration: 0.7,
          ease: "power4.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from(".work-card", {
        y: 44,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#work",
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".review-card", {
        y: 60,
        scale: 0.88,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: "#reviews",
          start: "top 72%",
          once: true,
        },
      });

      const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
      ).matches;

      if (finePointer) {
        document.body.classList.add("reel-cursor-ready");
        const dot = cursorDotRef.current;
        const ring = cursorRingRef.current;
        const ringLabel = cursorLabelRef.current;
        const portrait = portraitRef.current;
        const heroStage = heroStageRef.current;

        const xDot = dot ? gsap.quickTo(dot, "left", { duration: 0.08, ease: "power3.out" }) : null;
        const yDot = dot ? gsap.quickTo(dot, "top", { duration: 0.08, ease: "power3.out" }) : null;
        const xRing = ring ? gsap.quickTo(ring, "left", { duration: 0.24, ease: "power3.out" }) : null;
        const yRing = ring ? gsap.quickTo(ring, "top", { duration: 0.24, ease: "power3.out" }) : null;
        const xPic = portrait ? gsap.quickTo(portrait, "x", { duration: 0.45, ease: "power3.out" }) : null;
        const yPic = portrait ? gsap.quickTo(portrait, "y", { duration: 0.45, ease: "power3.out" }) : null;
        const rHeroY = heroStage ? gsap.quickTo(heroStage, "rotationY", { duration: 0.5, ease: "power3.out" }) : null;
        const rHeroX = heroStage ? gsap.quickTo(heroStage, "rotationX", { duration: 0.5, ease: "power3.out" }) : null;

        const onMouseMove = (e: MouseEvent) => {
          xDot?.(e.clientX);
          yDot?.(e.clientY);
          xRing?.(e.clientX);
          yRing?.(e.clientY);

          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          xPic?.(nx * 24);
          yPic?.(ny * 16);
          rHeroY?.(nx * 7);
          rHeroX?.(-ny * 5);

          root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((pill) => {
            const strength = Number(pill.getAttribute("data-parallax")) || 16;
            gsap.to(pill, {
              x: nx * strength,
              y: ny * strength,
              duration: 0.45,
              ease: "power2.out",
            });
          });
        };

        window.addEventListener("mousemove", onMouseMove);
        cleanups.push(() => {
          document.body.classList.remove("reel-cursor-ready");
          window.removeEventListener("mousemove", onMouseMove);
        });

        root.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
          const kind = el.getAttribute("data-cursor");
          const onEnter = () => {
            if (!ring || !ringLabel) return;
            if (kind === "project") {
              ring.style.width = "76px";
              ring.style.height = "76px";
              ring.style.backgroundColor = "#FF3B30";
              ring.style.borderColor = "#FF3B30";
              ring.style.color = "#F4F4F2";
              ringLabel.classList.remove("hidden");
            } else {
              ring.style.width = "52px";
              ring.style.height = "52px";
              ring.style.borderColor = "#FF3B30";
            }
          };
          const onLeave = () => {
            if (!ring || !ringLabel) return;
            const overDark = Boolean(root.querySelector("#contact:hover"));
            ring.style.width = "36px";
            ring.style.height = "36px";
            ring.style.backgroundColor = "transparent";
            ring.style.borderColor = overDark ? "#F4F4F2" : "#0A0A0A";
            ringLabel.classList.add("hidden");
          };
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("mouseenter", onEnter);
            el.removeEventListener("mouseleave", onLeave);
          });
        });

        const contactSection = root.querySelector<HTMLElement>("#contact");
        if (contactSection && ring && ringLabel) {
          const onCIn = () => {
            if (!ringLabel.classList.contains("hidden")) return;
            ring.style.borderColor = "#F4F4F2";
          };
          const onCOut = () => {
            if (!ringLabel.classList.contains("hidden")) return;
            ring.style.borderColor = "#0A0A0A";
          };
          contactSection.addEventListener("mouseenter", onCIn);
          contactSection.addEventListener("mouseleave", onCOut);
          cleanups.push(() => {
            contactSection.removeEventListener("mouseenter", onCIn);
            contactSection.removeEventListener("mouseleave", onCOut);
          });
        }

        root.querySelectorAll<HTMLElement>(".work-card").forEach((card) => {
          const onMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width - 0.5;
            const py = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, {
              rotationY: px * 9,
              rotationX: -py * 9,
              transformPerspective: 950,
              duration: 0.35,
              ease: "power2.out",
            });
          };
          const onOut = () => {
            gsap.to(card, {
              rotationY: 0,
              rotationX: 0,
              duration: 0.5,
              ease: "power3.out",
            });
          };
          card.addEventListener("mousemove", onMove);
          card.addEventListener("mouseleave", onOut);
          cleanups.push(() => {
            card.removeEventListener("mousemove", onMove);
            card.removeEventListener("mouseleave", onOut);
          });
        });

        if (mapStageRef.current) {
          const ms = mapStageRef.current;
          const onMMove = (e: MouseEvent) => {
            const r = ms.getBoundingClientRect();
            const mx = (e.clientX - r.left) / r.width - 0.5;
            const my = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(ms, {
              rotationY: mx * 6,
              rotationX: -my * 5,
              transformPerspective: 1400,
              duration: 0.4,
              ease: "power2.out",
            });
          };
          const onMOut = () => {
            gsap.to(ms, {
              rotationY: 0,
              rotationX: 0,
              duration: 0.6,
              ease: "power3.out",
            });
          };
          ms.addEventListener("mousemove", onMMove);
          ms.addEventListener("mouseleave", onMOut);
          cleanups.push(() => {
            ms.removeEventListener("mousemove", onMMove);
            ms.removeEventListener("mouseleave", onMOut);
          });
        }

        root.querySelectorAll<HTMLElement>(".magnetic").forEach((btn) => {
          const onBMove = (e: MouseEvent) => {
            const r = btn.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            gsap.to(btn, {
              x: dx * 0.28,
              y: dy * 0.28,
              duration: 0.3,
              ease: "power3.out",
            });
          };
          const onBOut = () => {
            gsap.to(btn, {
              x: 0,
              y: 0,
              duration: 0.55,
              ease: "elastic.out(1, 0.4)",
            });
          };
          btn.addEventListener("mousemove", onBMove);
          btn.addEventListener("mouseleave", onBOut);
          cleanups.push(() => {
            btn.removeEventListener("mousemove", onBMove);
            btn.removeEventListener("mouseleave", onBOut);
          });
        });

        gsap.ticker.lagSmoothing(1000, 16);

        const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ/#*";
        root.querySelectorAll<HTMLElement>(".nav-scramble").forEach((link) => {
          const target = link.getAttribute("data-scramble") || link.textContent || "";
          let timer: ReturnType<typeof setInterval>;
          const onSEnter = () => {
            let frame = 0;
            clearInterval(timer);
            timer = setInterval(() => {
              link.textContent = target
                .split("")
                .map((_, idx) =>
                  idx < frame
                    ? target[idx]
                    : glyphs[Math.floor(Math.random() * glyphs.length)]
                )
                .join("");
              frame += 0.45;
              if (frame >= target.length) {
                link.textContent = target;
                clearInterval(timer);
              }
            }, 26);
          };
          link.addEventListener("mouseenter", onSEnter);
          cleanups.push(() => {
            clearInterval(timer);
            link.removeEventListener("mouseenter", onSEnter);
          });
        });
      } else {
        // Mobile touch & gyroscope smooth 3D hero parallax (passive, 60fps GPU)
        const portrait = portraitRef.current;
        const heroStage = heroStageRef.current;
        const xPic = portrait ? gsap.quickTo(portrait, "x", { duration: 0.5, ease: "power3.out" }) : null;
        const yPic = portrait ? gsap.quickTo(portrait, "y", { duration: 0.5, ease: "power3.out" }) : null;
        const rHeroY = heroStage ? gsap.quickTo(heroStage, "rotationY", { duration: 0.55, ease: "power3.out" }) : null;
        const rHeroX = heroStage ? gsap.quickTo(heroStage, "rotationX", { duration: 0.55, ease: "power3.out" }) : null;

        const onTouchMove = (e: TouchEvent) => {
          const t = e.touches[0];
          if (!t) return;
          const nx = t.clientX / window.innerWidth - 0.5;
          const ny = t.clientY / window.innerHeight - 0.5;
          xPic?.(nx * 18);
          yPic?.(ny * 12);
          rHeroY?.(nx * 5);
          rHeroX?.(-ny * 4);
        };

        const onDeviceOrient = (e: DeviceOrientationEvent) => {
          if (e.gamma == null || e.beta == null) return;
          const nx = Math.max(-1, Math.min(1, e.gamma / 30)) * 0.5;
          const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 35)) * 0.5;
          xPic?.(nx * 16);
          yPic?.(ny * 10);
          rHeroY?.(nx * 5);
          rHeroX?.(-ny * 4);
        };

        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("deviceorientation", onDeviceOrient, { passive: true });
        cleanups.push(() => {
          window.removeEventListener("touchmove", onTouchMove);
          window.removeEventListener("deviceorientation", onDeviceOrient);
        });
      }
    }, root);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const chars = displayWord.split("");

  return (
    <div
      ref={rootRef}
      className="reel-root relative min-h-screen bg-[#F4F4F2] text-[#0A0A0A] selection:bg-[#FF3B30] selection:text-[#F4F4F2]"
    >
      {/* Interactive WebGL 3D Spatial Wireframe & Particle Canvas */}
      <ReelScene3D />

      {/* Film-grain overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom Cursor (Desktop Mouse Only) */}
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[150] hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3B30] md:block"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[149] hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#0A0A0A] bg-transparent text-[9px] font-bold uppercase tracking-widest text-[#0A0A0A] transition-[width,height,background-color,border-color,color] duration-200 md:flex"
      >
        <span ref={cursorLabelRef} className="hidden">
          VIEW
        </span>
      </div>

      {/* Preloader */}
      {!preloaderDone && (
        <div
          ref={preloaderRef}
          aria-label="Loading Bhaskar Reddy portfolio"
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#0A0A0A] px-6 py-8 text-[#F4F4F2] sm:px-10 sm:py-10"
        >
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F4F4F2]/40 px-3 py-1">
              <img
                src="/logo-me.png"
                alt="Bhaskar Reddy logo"
                className="h-5 w-5 rounded-full object-contain"
              />
              <span>Bhaskar Reddy</span>
            </span>
            <span className="rounded-full border border-[#F4F4F2]/40 px-3 py-1 text-[#FF3B30]">
              BARMO Studio
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#F4F4F2]/60">
                Loading Identity
              </p>
              <p className="font-editorial mt-1 text-2xl sm:text-4xl">
                AI Builder &amp; App Developer
              </p>
            </div>
            <div className="font-editorial text-6xl tabular-nums leading-none sm:text-8xl md:text-9xl">
              <span ref={countRef}>00</span>
              <span className="text-[#FF3B30]">%</span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-[80] px-4 py-4 sm:px-8 sm:py-5">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-[1440px] items-center justify-between gap-3"
        >
          <a
            href="#hero"
            data-cursor="link"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#0A0A0A] bg-[#F4F4F2] py-1 pl-1.5 pr-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
          >
            <img
              src="/logo-me.png"
              alt="Bhaskar Reddy personal logo mark"
              className="h-7 w-7 rounded-full object-contain transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
            />
            <span>Bhaskar Reddy</span>
          </a>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href="#work"
              data-scramble="Work"
              data-cursor="link"
              className="nav-scramble rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
            >
              Work
            </a>
            <a
              href="#about"
              data-scramble="About"
              data-cursor="link"
              className="nav-scramble rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
            >
              About
            </a>
            <a
              href="#contact"
              data-scramble="Contact"
              data-cursor="link"
              className="nav-scramble rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              data-cursor="link"
              className="magnetic hidden items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30] hover:text-[#F4F4F2] md:inline-flex"
            >
              <span>Let&rsquo;s Talk</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F2] md:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Drawer */}
      {menuOpen && (
        <div
          id="mobile-menu-drawer"
          className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#0A0A0A] px-6 pb-24 pt-6 text-[#F4F4F2] md:hidden"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-[#F4F4F2]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                Bhaskar Reddy · BARMO
              </span>
              <button
                id="mobile-drawer-close"
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#FF3B30] bg-[#FF3B30] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F2]"
              >
                <span>Close</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="mt-10 flex flex-col gap-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4F4F2]/60">
                Navigation · BARMO
              </p>
              <a
                href="#work"
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-6xl text-[#F4F4F2] hover:text-[#FF3B30]"
              >
                01 / Work
              </a>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-6xl text-[#F4F4F2] hover:text-[#FF3B30]"
              >
                02 / About
              </a>
              <a
                href="#reviews"
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-6xl text-[#F4F4F2] hover:text-[#FF3B30]"
              >
                03 / Reviews
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="font-editorial text-6xl text-[#F4F4F2] hover:text-[#FF3B30]"
              >
                04 / Contact
              </a>
            </div>
          </div>

          <div className="space-y-4 border-t border-[#F4F4F2]/20 pt-6">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex w-full items-center justify-between rounded-full border border-[#FF3B30] bg-[#FF3B30] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F2]"
            >
              <span>{PROFILE.email}</span>
              <span>↗</span>
            </a>
            <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.14em]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#F4F4F2]/40 px-3 py-1.5"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#F4F4F2]/40 px-3 py-1.5"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#F4F4F2]/40 px-3 py-1.5"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom-Center Toggle: [ DEVELOPER | PORTFOLIO ] */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[75] flex justify-center px-4 sm:bottom-6">
        <div
          role="group"
          aria-label="Toggle headline word between Developer and Portfolio"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#0A0A0A] bg-[#F4F4F2] p-1 shadow-[0_8px_24px_rgba(10,10,10,0.08)]"
        >
          <button
            id="toggle-developer"
            type="button"
            aria-pressed={activeWordKey === "developer"}
            onClick={() => switchHeroWord("developer")}
            data-cursor="link"
            className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
              activeWordKey === "developer"
                ? "bg-[#0A0A0A] text-[#F4F4F2]"
                : "bg-transparent text-[#0A0A0A] hover:text-[#FF3B30]"
            }`}
          >
            DEVELOPER
          </button>
          <span aria-hidden="true" className="px-1 text-xs font-semibold text-[#0A0A0A]/40">
            |
          </span>
          <button
            id="toggle-portfolio"
            type="button"
            aria-pressed={activeWordKey === "portfolio"}
            onClick={() => switchHeroWord("portfolio")}
            data-cursor="link"
            className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
              activeWordKey === "portfolio"
                ? "bg-[#0A0A0A] text-[#F4F4F2]"
                : "bg-transparent text-[#0A0A0A] hover:text-[#FF3B30]"
            }`}
          >
            PORTFOLIO
          </button>
        </div>
      </div>

      <main id="main-content" className="relative z-[5]">
        {/* =================================================================
            SECTION 1: HERO
           ================================================================= */}
        <section
          id="hero"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[#0A0A0A] bg-[#F4F4F2]/75 px-4 pb-24 pt-24 sm:px-8 sm:pb-16 sm:pt-28"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.16em]">
            <span className="rounded-full border border-[#0A0A0A] px-3 py-1">
              AI Builder &amp; App Developer
            </span>
            <div className="flex items-center gap-3">
              <div className="cube-scene hidden sm:block" aria-hidden="true">
                <div ref={cubeRef} className="cube-3d">
                  <div className="cube-face cube-face-front" />
                  <div className="cube-face cube-face-back" />
                  <div className="cube-face cube-face-right" />
                  <div className="cube-face cube-face-left" />
                  <div className="cube-face cube-face-top" />
                  <div className="cube-face cube-face-bottom" />
                </div>
              </div>
              <span className="rounded-full border border-[#0A0A0A] px-3 py-1">
                Founder, BARMO
              </span>
            </div>
          </div>

          <div
            id="hero-3d-stage"
            className="stage-3d relative mx-auto my-auto flex min-h-[440px] w-full max-w-[1440px] items-center justify-center pb-14 pt-20 sm:min-h-[540px] sm:py-12"
          >
            <div
              ref={heroStageRef}
              className="relative flex w-full items-center justify-center"
            >
              <div
                className="z-gyro-plane pointer-events-none absolute inset-0 z-0"
                aria-hidden="true"
              >
                <div className="hero-gyro-ring-a" />
                <div className="hero-gyro-ring-b" />
              </div>

              {/* LAYER 1: Back Text */}
              <h1
                ref={backWordRef}
                aria-label="Bhaskar Reddy — Developer Portfolio"
                className="hero-giant-text relative z-10 flex w-full justify-between text-[#0A0A0A]"
              >
                {chars.map((ch, idx) => (
                  <span
                    key={`b-${idx}`}
                    data-char-idx={idx}
                    onMouseEnter={() => handleCharEnter(idx)}
                    onMouseLeave={() => handleCharLeave(idx)}
                    className="hero-letter-slot"
                  >
                    <span className="hero-letter">{ch}</span>
                  </span>
                ))}
              </h1>

              {/* LAYER 2: Cutout Portrait */}
              <div
                id="hero-portrait-wrap"
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  ref={portraitRef}
                  className="relative flex items-center justify-center"
                >
                  {!meMissing ? (
                    <img
                      id="hero-cutout-img"
                      src="/me.png"
                      alt="Bhaskar Reddy cutout studio portrait"
                      style={{
                        filter: "drop-shadow(0 28px 34px rgba(10, 10, 10, 0.24))",
                      }}
                      className="h-[46vh] w-auto max-w-none select-none object-contain contrast-105 sm:h-[60vh] lg:h-[68vh]"
                      onError={() => setMeMissing(true)}
                    />
                  ) : (
                    <svg
                      viewBox="0 0 360 460"
                      aria-label="Cutout silhouette placeholder"
                      className="h-[43vh] w-auto select-none sm:h-[57vh] lg:h-[65vh]"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M180 42C142 42 114 70 114 114C114 150 136 183 180 183C224 183 246 150 246 114C246 70 218 42 180 42Z"
                        fill="#0A0A0A"
                      />
                      <path
                        d="M148 178L138 205C92 222 48 258 34 328L22 452H338L326 328C312 258 268 222 222 205L212 178H148Z"
                        fill="#0A0A0A"
                      />
                      <path d="M138 214L180 258L222 214" stroke="#FF3B30" strokeWidth="3" />
                    </svg>
                  )}
                </div>
              </div>

              {/* LAYER 3: Clipped Front Text */}
              <div
                ref={frontWordRef}
                aria-hidden="true"
                className="hero-giant-text hero-front-clip pointer-events-none absolute inset-0 z-30 flex w-full items-center justify-between text-[#0A0A0A]"
              >
                {chars.map((ch, idx) => (
                  <span
                    key={`f-${idx}`}
                    data-char-idx={idx}
                    className="hero-letter-slot"
                  >
                    <span className="hero-letter">{ch}</span>
                  </span>
                ))}
              </div>
            </div>

            <span
              data-parallax="24"
              className="hero-float-pill z-pill-plane pointer-events-none absolute left-[2%] top-6 z-40 rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:left-[6%] sm:top-6 sm:text-[11px]"
            >
              AI &amp; UI/UX
            </span>
            <span
              data-parallax="-20"
              className="hero-float-pill z-pill-plane pointer-events-none absolute right-[2%] top-6 z-40 rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:right-[7%] sm:top-8 sm:text-[11px]"
            >
              Portfolio 2026
            </span>
            <span
              data-parallax="18"
              className="hero-float-pill z-pill-plane pointer-events-none absolute bottom-2 left-[3%] z-40 rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:bottom-6 sm:left-[9%] sm:text-[11px]"
            >
              Based in India
            </span>
            <span
              data-parallax="-26"
              className="hero-float-pill z-pill-plane pointer-events-none absolute bottom-2 right-[3%] z-40 rounded-full border border-[#FF3B30] bg-[#FF3B30] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4F4F2] sm:bottom-6 sm:right-[8%] sm:text-[11px]"
            >
              Scroll ↓
            </span>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 border-t border-[#0A0A0A]/25 pt-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-xs leading-relaxed text-[#0A0A0A]/85 sm:text-sm">
              {PROFILE.intro}
            </p>

            <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 md:justify-end">
              <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em]">
                7 Shipped Builds
              </span>
              <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.1em]">
                6 Studio Services
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F4F4F2]">
                <span className="h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
                <span>Open to work</span>
              </span>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: INFINITE MARQUEE
           ================================================================= */}
        <section
          aria-label="Core capabilities marquee"
          className="overflow-hidden border-b border-[#0A0A0A] bg-[#0A0A0A] py-5 text-[#F4F4F2] sm:py-6"
        >
          <div
            ref={marqueeRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="font-editorial flex items-center gap-6 pr-6 text-3xl tracking-tight sm:gap-10 sm:pr-10 sm:text-5xl"
              >
                <span>AI BUILDER</span>
                <span className="text-[#FF3B30]">•</span>
                <span>ANDROID APPS</span>
                <span className="text-[#FF3B30]">•</span>
                <span>WEB DESIGN</span>
                <span className="text-[#FF3B30]">•</span>
                <span>AI WEBSITES</span>
                <span className="text-[#FF3B30]">•</span>
                <span>CREATIVE DEV</span>
                <span className="text-[#FF3B30]">•</span>
                <span>BARMO STUDIO</span>
                <span className="text-[#FF3B30]">•</span>
              </div>
            ))}
          </div>
        </section>

        {/* =================================================================
            SECTION 2B: SCROLL-LINKED 3D MOTION LAB & HARDWARE VIDEO FRAME
           ================================================================= */}
        <section
          id="motion-showcase"
          ref={motionSectionRef}
          aria-label="Scroll-linked 3D video showcase"
          className="border-b border-[#0A0A0A] bg-[#F4F4F2]/85 px-4 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#FF3B30] bg-[#FF3B30] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F4F2]">
                  WebGL 3D + Video Sync
                </span>
                <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                  Progress <span ref={videoPctRef}>00</span>%
                </span>
              </div>

              <SplitHeading
                text="Kinetic Engineering."
                className="font-editorial mt-5 text-5xl text-[#0A0A0A] sm:text-6xl lg:text-7xl"
              />

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#0A0A0A]/80 sm:text-base">
                Real-time Three.js geometry, GPU-composited transitions, and frame-locked video scrubbing engineered for crisp 60fps feedback across mobile and desktop.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-cursor="link"
                  onClick={() => {
                    const next = !videoScrubRef.current;
                    videoScrubRef.current = next;
                    setVideoScrubMode(next);
                    const vid = videoRef.current;
                    if (!vid) return;
                    if (next) vid.pause();
                    else void vid.play().catch(() => {});
                  }}
                  className="min-h-[48px] rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F2] transition-transform active:scale-95 hover:border-[#FF3B30] hover:bg-[#FF3B30]"
                >
                  {videoScrubMode ? "Scrubbing on Scroll ↕" : "Auto Playing Loop ▶"}
                </button>
                <span className="rounded-full border border-[#0A0A0A] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em]">
                  Scroll down to scrub frames
                </span>
              </div>
            </div>

            <div className="stage-3d flex justify-center lg:justify-end">
              <div
                ref={motionDeviceRef}
                className="w-full max-w-[520px] border border-[#0A0A0A] bg-[#0A0A0A] p-2.5 shadow-[10px_10px_0_#FF3B30] will-change-transform"
              >
                <div className="mb-2 flex items-center justify-between px-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4F4F2]/75">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FF3B30]" />
                    <span>BARMO · SPATIAL ENGINE</span>
                  </span>
                  <span>{videoScrubMode ? "FRAME SYNC" : "LIVE LOOP"}</span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F4F4F2]/20 bg-[#0A0A0A]">
                  <video
                    ref={videoRef}
                    src="/assets/clip.mp4"
                    poster="/assets/clip-poster.jpg"
                    muted
                    playsInline
                    loop
                    preload="auto"
                    aria-label="BARMO spatial motion engine demo"
                    className="h-full w-full object-cover contrast-125"
                  />
                </div>

                <div className="mt-2.5 h-1.5 w-full bg-[#F4F4F2]/15">
                  <div
                    ref={videoProgressRef}
                    className="h-full w-full origin-left scale-x-0 bg-[#FF3B30] will-change-transform"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3: ABOUT
           ================================================================= */}
        <section
          id="about"
          className="border-b border-[#0A0A0A] bg-[#F4F4F2]/85 px-4 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A0A0A] pb-5">
              <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                01 — About Bhaskar Reddy
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0A0A0A]/70">
                Learn by building · Experiment · Ship
              </span>
            </div>

            <div className="mt-12 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div className="relative">
                <div className="overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A]">
                  {!aboutFallback ? (
                    <img
                      id="about-parallax-img"
                      src="/assets/about.jpg"
                      alt="Bhaskar Reddy, founder of BARMO studio portrait"
                      loading="lazy"
                      className="aspect-[4/5] w-full scale-110 object-cover object-top grayscale contrast-125 will-change-transform"
                      onError={() => setAboutFallback(true)}
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col justify-between bg-[#0A0A0A] p-8 text-[#F4F4F2]">
                      <span className="rounded-full border border-[#F4F4F2]/40 px-3 py-1 text-[10px] uppercase tracking-[0.16em]">
                        Bhaskar Reddy
                      </span>
                      <p className="font-editorial text-5xl leading-none">
                        BUILT TO LEARN BY SHIPPING.
                      </p>
                      <span className="text-xs text-[#FF3B30]">Founder · BARMO</span>
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                  <span>Bhaskar Reddy · India</span>
                  <Link href="/about" className="font-semibold text-[#FF3B30] hover:underline">
                    Full Story →
                  </Link>
                </div>
              </div>

              <div>
                <SplitHeading
                  text={PROFILE.aboutHeading}
                  className="font-editorial text-5xl text-[#0A0A0A] sm:text-7xl"
                />

                <p
                  id="about-scrub-text"
                  className="mt-8 text-2xl font-medium leading-[1.32] tracking-tight text-[#0A0A0A] sm:text-4xl"
                >
                  {aboutWords.map((w, i) => (
                    <span
                      key={`${w}-${i}`}
                      className={`scrub-word inline-block ${
                        HIGHLIGHT_WORDS.has(w) ? "text-[#FF3B30]" : ""
                      }`}
                      style={{ opacity: 0.18 }}
                    >
                      {w}&nbsp;
                    </span>
                  ))}
                </p>

                <blockquote className="mt-8 border-l-2 border-[#FF3B30] pl-5 text-sm font-medium italic text-[#0A0A0A]/80 sm:text-base">
                  &ldquo;{PROFILE.philosophy}&rdquo;
                </blockquote>

                <div className="mt-10 border-t border-[#0A0A0A]/20 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]/65">
                    Core Technologies &amp; Craft
                  </p>
                  <ul id="skills-pills" className="mt-4 flex flex-wrap gap-2">
                    {SKILLS.map((skill) => (
                      <li
                        key={skill}
                        className="skill-pill rounded-full border border-[#0A0A0A] bg-[#F4F4F2] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.1em] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#FF3B30] hover:bg-[#0A0A0A] hover:text-[#F4F4F2] active:scale-95"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-[#0A0A0A]/20 pt-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0A0A0A]/65">
                      BARMO Studio Services
                    </p>
                    <Link
                      href="/services"
                      data-cursor="link"
                      className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF3B30] hover:underline"
                    >
                      Scope &amp; Pricing →
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {SERVICES_SHORT.map((srv) => (
                      <div
                        key={srv.title}
                        className="flex items-center justify-between border border-[#0A0A0A] px-4 py-2.5 text-xs"
                      >
                        <span className="font-semibold">{srv.title}</span>
                        <span className="text-[#FF3B30]">{srv.timeline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: SELECTED WORK
           ================================================================= */}
        <section
          id="work"
          className="border-b border-[#0A0A0A] bg-[#F4F4F2]/85 px-4 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0A0A0A] pb-6">
              <div>
                <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                  02 — Selected Work
                </span>
                <SplitHeading
                  text="Featured Builds"
                  className="font-editorial mt-4 text-5xl text-[#0A0A0A] sm:text-7xl lg:text-8xl"
                />
              </div>
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.12em]">
                <Link
                  href="/projects"
                  data-cursor="link"
                  className="rounded-full border border-[#0A0A0A] px-4 py-2 font-semibold hover:border-[#FF3B30] hover:text-[#FF3B30]"
                >
                  All 7 Projects →
                </Link>
              </div>
            </div>

            <div
              ref={workTrackRef}
              onScroll={onWorkScroll}
              className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0"
            >
              {/* 01: Flowba */}
              <article
                data-cursor="project"
                data-inactive={activeWorkSlide === 0 ? "none" : "left"}
                className="work-card card-3d group w-[86vw] max-w-[460px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 transition-transform duration-300 hover:border-[#FF3B30] md:w-auto md:max-w-none md:shrink md:p-7"
              >
                <div className="card-3d-layer-sm flex items-start justify-between gap-4">
                  <span className="font-editorial text-6xl leading-none text-[#0A0A0A] sm:text-7xl">
                    01
                  </span>
                  <span className="rounded-full border border-[#FF3B30] bg-[#FF3B30] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4F4F2]">
                    V1 Live · More Coming
                  </span>
                </div>

                <div className="card-3d-layer-md mt-5 aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F4F2]">
                  <div className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-500 ease-out group-hover:scale-105">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]/65">
                      <span>Voice-First Android Companion</span>
                      <span className="text-[#FF3B30]">● HOLD TO TALK</span>
                    </div>
                    <p className="font-editorial text-5xl leading-none sm:text-6xl">
                      FLOWBA <span className="text-[#FF3B30]">AI</span>
                    </p>
                    <div className="flex items-center justify-between border-t border-[#F4F4F2]/20 pt-3 text-[11px] uppercase tracking-[0.14em]">
                      <span>WhisperFlow AI</span>
                      <span>Kotlin · Jetpack Compose</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-editorial text-3xl text-[#0A0A0A] sm:text-4xl">
                    Flowba
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/65">
                    Android · Voice AI
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/80">
                  Flowba (also WhisperFlow AI) is a voice-first Android companion for hands-free speech input, floating AI conversations, and Supabase-synced workflows.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Kotlin
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Jetpack Compose
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Material 3
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0A0A0A]/20 pt-4">
                  <a
                    href="https://whisperflow-ai.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30]"
                  >
                    Visit Live ↗
                  </a>
                  <Link
                    href="/projects/flowba"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
                  >
                    Case Study
                  </Link>
                </div>
              </article>

              {/* 02: ONLYUS */}
              <article
                data-cursor="project"
                data-inactive={activeWorkSlide === 1 ? "none" : activeWorkSlide < 1 ? "right" : "left"}
                className="work-card work-col-offset card-3d group w-[86vw] max-w-[460px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 transition-transform duration-300 hover:border-[#FF3B30] md:w-auto md:max-w-none md:shrink md:p-7"
              >
                <div className="card-3d-layer-sm flex items-start justify-between gap-4">
                  <span className="font-editorial text-6xl leading-none text-[#0A0A0A] sm:text-7xl">
                    02
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4F4F2]">
                    Live Product
                  </span>
                </div>

                <div className="card-3d-layer-md mt-5 aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F4F2]">
                  {!onlyusFallback ? (
                    <img
                      src="/assets/onlyus-home.jpg"
                      alt="ONLYUS private couples web app interface"
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale contrast-125 transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={() => setOnlyusFallback(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-500 ease-out group-hover:scale-105">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]/65">
                        <span>Two-Member Private Space</span>
                        <span className="text-[#FF3B30]">● RLS PAIRED</span>
                      </div>
                      <p className="font-editorial text-5xl leading-none sm:text-6xl">
                        ONLY<span className="text-[#FF3B30]">US</span>
                      </p>
                      <div className="flex items-center justify-between border-t border-[#F4F4F2]/20 pt-3 text-[11px] uppercase tracking-[0.14em]">
                        <span>Memories &amp; Real-Time Chat</span>
                        <span>TypeScript · React</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-editorial text-3xl text-[#0A0A0A] sm:text-4xl">
                    ONLYUS
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/65">
                    Web App · Product
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/80">
                  A private digital space designed for couples—featuring Supabase Row Level Security two-member pairing, shared memories, journaling, and real-time chat.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    TypeScript
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    React
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Zustand
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0A0A0A]/20 pt-4">
                  <a
                    href="https://onlyus-nu.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30]"
                  >
                    Visit Live ↗
                  </a>
                  <Link
                    href="/projects/onlyus"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
                  >
                    Case Study
                  </Link>
                </div>
              </article>

              {/* 03: BARMO AR */}
              <article
                data-cursor="project"
                data-inactive={activeWorkSlide === 2 ? "none" : activeWorkSlide < 2 ? "right" : "left"}
                className="work-card card-3d group w-[86vw] max-w-[460px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 transition-transform duration-300 hover:border-[#FF3B30] md:w-auto md:max-w-none md:shrink md:p-7"
              >
                <div className="card-3d-layer-sm flex items-start justify-between gap-4">
                  <span className="font-editorial text-6xl leading-none text-[#0A0A0A] sm:text-7xl">
                    03
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Prototype · APK v1.7
                  </span>
                </div>

                <div className="card-3d-layer-md mt-5 aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A] bg-[#F4F4F2] text-[#0A0A0A]">
                  <div className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-500 ease-out group-hover:scale-105">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#0A0A0A]/70">
                      <span>Camera Multiplayer Shooter</span>
                      <span className="text-[#FF3B30]">● LIVE TARGET LOCK</span>
                    </div>
                    <p className="font-editorial text-5xl leading-none sm:text-6xl">
                      BARMO <span className="text-[#FF3B30]">AR</span>
                    </p>
                    <div className="flex items-center justify-between border-t border-[#0A0A0A]/25 pt-3 text-[11px] uppercase tracking-[0.14em]">
                      <span>COME RA · QR Lobbies</span>
                      <span>WebXR · MediaPipe</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-editorial text-3xl text-[#0A0A0A] sm:text-4xl">
                    BARMO AR (COME RA)
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/65">
                    WebXR · Android
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/80">
                  Real-world camera multiplayer shooter where friends battle in physical surroundings using MediaPipe live person lock, WebXR, QR lobbies, and Supabase combat resolution.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Next.js
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Three.js &amp; WebXR
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    MediaPipe
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0A0A0A]/20 pt-4">
                  <a
                    href="https://github.com/bhaskar24barmo-stack/come-ra"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30]"
                  >
                    View Repo ↗
                  </a>
                  <Link
                    href="/projects/barmo-ar"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:border-[#FF3B30] hover:text-[#FF3B30]"
                  >
                    Case Study
                  </Link>
                </div>
              </article>

              {/* 04: BARMO VR */}
              <article
                data-cursor="project"
                data-inactive={activeWorkSlide === 3 ? "none" : "right"}
                className="work-card work-col-offset card-3d group w-[86vw] max-w-[460px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 transition-transform duration-300 hover:border-[#FF3B30] md:w-auto md:max-w-none md:shrink md:p-7"
              >
                <div className="card-3d-layer-sm flex items-start justify-between gap-4">
                  <span className="font-editorial text-6xl leading-none text-[#0A0A0A] sm:text-7xl">
                    04
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    Prototype · APK
                  </span>
                </div>

                <div className="card-3d-layer-md mt-5 aspect-[16/10] w-full overflow-hidden border border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F4F2]">
                  <div className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-500 ease-out group-hover:scale-105">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F4F4F2]/65">
                      <span>Native Mixed Reality Shell</span>
                      <span className="text-[#FF3B30]">● STEREO OPENGL ES</span>
                    </div>
                    <p className="font-editorial text-5xl leading-none sm:text-6xl">
                      BARMO <span className="text-[#FF3B30]">VR</span>
                    </p>
                    <div className="flex items-center justify-between border-t border-[#F4F4F2]/20 pt-3 text-[11px] uppercase tracking-[0.14em]">
                      <span>CameraX Passthrough</span>
                      <span>Hand Pinch Tracking</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-editorial text-3xl text-[#0A0A0A] sm:text-4xl">
                    BARMO VR
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]/65">
                    Mixed Reality
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#0A0A0A]/80">
                  Native Kotlin Android mixed-reality headset shell featuring CameraX passthrough, MediaPipe hand pinch cursor gestures, floating browser/dock windows, and OpenGL ES stereo rendering.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    Kotlin
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    CameraX
                  </span>
                  <span className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[11px] font-medium">
                    OpenGL ES
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0A0A0A]/20 pt-4">
                  <Link
                    href="/projects/barmo-vr"
                    data-cursor="link"
                    className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30]"
                  >
                    Case Study ↗
                  </Link>
                </div>
              </article>
            </div>

            {/* Mobile Carousel Pagination & Thumb Controls (48x48 tap targets) */}
            <div className="mt-5 flex items-center justify-between md:hidden">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      activeWorkSlide === idx
                        ? "w-6 bg-[#FF3B30]"
                        : "w-1.5 bg-[#0A0A0A]/25"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() => scrollWorkTo(activeWorkSlide - 1)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#F4F4F2] text-sm font-semibold text-[#0A0A0A] active:bg-[#0A0A0A] active:text-[#F4F4F2]"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() => scrollWorkTo(activeWorkSlide + 1)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#0A0A0A] bg-[#F4F4F2] text-sm font-semibold text-[#0A0A0A] active:bg-[#0A0A0A] active:text-[#F4F4F2]"
                >
                  →
                </button>
              </div>
            </div>

            {/* Compact Catalog Strip */}
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Link
                href="/barmo"
                data-cursor="link"
                className="compact-3d-card flex items-center justify-between border border-[#0A0A0A] bg-[#F4F4F2] p-5 hover:bg-[#0A0A0A] hover:text-[#F4F4F2]"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF3B30]">
                    05 · Studio Umbrella
                  </span>
                  <h4 className="font-editorial mt-1 text-2xl">BARMO</h4>
                </div>
                <span className="text-sm">↗</span>
              </Link>
              <Link
                href="/projects/looplab"
                data-cursor="link"
                className="compact-3d-card flex items-center justify-between border border-[#0A0A0A] bg-[#F4F4F2] p-5 hover:bg-[#0A0A0A] hover:text-[#F4F4F2]"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF3B30]">
                    06 · Live JS Motion Lib
                  </span>
                  <h4 className="font-editorial mt-1 text-2xl">Looplab</h4>
                </div>
                <span className="text-sm">↗</span>
              </Link>
              <Link
                href="/projects/voice-crm"
                data-cursor="link"
                className="compact-3d-card flex items-center justify-between border border-[#0A0A0A] bg-[#F4F4F2] p-5 hover:bg-[#0A0A0A] hover:text-[#F4F4F2]"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF3B30]">
                    07 · Prototype SaaS
                  </span>
                  <h4 className="font-editorial mt-1 text-2xl">Voice CRM</h4>
                </div>
                <span className="text-sm">↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 5: TESTIMONIALS MAP
           ================================================================= */}
        <section
          id="reviews"
          className="border-b border-[#0A0A0A] bg-[#F4F4F2]/85 px-4 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#0A0A0A] pb-6">
              <div>
                <span className="rounded-full border border-[#FF3B30] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF3B30]">
                  03 — Global Reviews (Editable Placeholders)
                </span>
                <SplitHeading
                  text="Pinned Feedback Map"
                  className="font-editorial mt-4 text-5xl text-[#0A0A0A] sm:text-7xl"
                />
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#0A0A0A]/75">
                Placeholder cards ready for verified client testimonials as BARMO studio engagements publish.
              </p>
            </div>

            <div
              ref={mapStageRef}
              className="map-3d-wrap relative mt-10 overflow-hidden border border-[#0A0A0A] bg-[#F4F4F2] p-5 sm:p-10 lg:min-h-[540px]"
            >
              <svg
                viewBox="0 0 1000 480"
                aria-hidden="true"
                className="pointer-events-none mx-auto hidden h-auto w-full opacity-35 lg:block"
              >
                {worldDots.map((d, i) => (
                  <circle key={i} cx={d.x} cy={d.y} r="2.2" fill="#0A0A0A" />
                ))}
              </svg>

              <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:block lg:overflow-visible lg:pb-0">
                <article className="review-card relative w-[82vw] max-w-[330px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 shadow-[6px_6px_0_#0A0A0A] lg:pointer-events-auto lg:absolute lg:left-[3%] lg:top-[8%] lg:w-[260px] lg:max-w-none lg:shrink">
                  <span
                    className="pin-pulse relative mb-3 inline-block h-3 w-3 rounded-full bg-[#FF3B30]"
                    aria-hidden="true"
                  />
                  <span className="ml-2 rounded-full border border-[#FF3B30] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#FF3B30]">
                    Editable Placeholder 01
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#0A0A0A]">
                    &ldquo;[Placeholder] Clean Next.js architecture shipped on schedule with strong technical SEO and sharp motion execution.&rdquo;
                  </p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]/65">
                    Founder Name · Startup Client (US)
                  </p>
                </article>

                <article className="review-card relative w-[82vw] max-w-[330px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 shadow-[6px_6px_0_#0A0A0A] lg:pointer-events-auto lg:absolute lg:left-[35%] lg:top-[6%] lg:w-[260px] lg:max-w-none lg:shrink">
                  <span
                    className="pin-pulse relative mb-3 inline-block h-3 w-3 rounded-full bg-[#FF3B30]"
                    aria-hidden="true"
                  />
                  <span className="ml-2 rounded-full border border-[#FF3B30] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#FF3B30]">
                    Editable Placeholder 02
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#0A0A0A]">
                    &ldquo;[Placeholder] Rapid AI workflow prototype that turned rough voice notes into structured customer records cleanly.&rdquo;
                  </p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]/65">
                    Product Lead · SaaS Team (EU)
                  </p>
                </article>

                <article className="review-card relative w-[82vw] max-w-[330px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 shadow-[6px_6px_0_#0A0A0A] lg:pointer-events-auto lg:absolute lg:bottom-[6%] lg:left-[44%] lg:w-[270px] lg:max-w-none lg:shrink">
                  <span
                    className="pin-pulse relative mb-3 inline-block h-3 w-3 rounded-full bg-[#FF3B30]"
                    aria-hidden="true"
                  />
                  <span className="ml-2 rounded-full border border-[#FF3B30] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#FF3B30]">
                    Editable Placeholder 03
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#0A0A0A]">
                    &ldquo;[Placeholder] Fast custom Android app build in Kotlin with reliable speech input and thoughtful mobile ergonomics.&rdquo;
                  </p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]/65">
                    Client Partner · Bengaluru (IN)
                  </p>
                </article>

                <article className="review-card relative w-[82vw] max-w-[330px] shrink-0 snap-center border border-[#0A0A0A] bg-[#F4F4F2] p-5 shadow-[6px_6px_0_#0A0A0A] lg:pointer-events-auto lg:absolute lg:right-[3%] lg:top-[12%] lg:w-[260px] lg:max-w-none lg:shrink">
                  <span
                    className="pin-pulse relative mb-3 inline-block h-3 w-3 rounded-full bg-[#FF3B30]"
                    aria-hidden="true"
                  />
                  <span className="ml-2 rounded-full border border-[#FF3B30] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#FF3B30]">
                    Editable Placeholder 04
                  </span>
                  <p className="mt-3 text-xs leading-relaxed text-[#0A0A0A]">
                    &ldquo;[Placeholder] Direct communication with Bhaskar throughout scoping, AI chatbot integration, and launch.&rdquo;
                  </p>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A]/65">
                    Studio Collaborator · APAC
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 6: CONTACT
           ================================================================= */}
        <section
          id="contact"
          className="bg-[#0A0A0A] px-4 pb-24 pt-20 text-[#F4F4F2] sm:px-8 sm:pb-24 sm:pt-28"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full border border-[#F4F4F2]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                04 — Start a Project
              </span>
              <span className="rounded-full border border-[#FF3B30] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF3B30]">
                BARMO · Open for Quotes
              </span>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-8 border-b border-[#F4F4F2]/20 pb-14 lg:flex-row lg:items-end">
              <SplitHeading
                text="LET'S TALK"
                accentWord="TALK"
                className="lets-talk-3d font-editorial text-[20vw] leading-[0.82] text-[#F4F4F2] sm:text-[15vw] lg:text-[12.5rem]"
              />

              <a
                href={`mailto:${PROFILE.email}?subject=Project%20Inquiry%20%E2%80%94%20Bhaskar%20Reddy%20%C3%97%20BARMO`}
                data-cursor="link"
                className="magnetic inline-flex h-32 w-32 shrink-0 flex-col items-center justify-center rounded-full border border-[#FF3B30] bg-[#FF3B30] text-center text-xs font-bold uppercase tracking-[0.14em] text-[#F4F4F2] transition-transform sm:h-40 sm:w-40"
              >
                <span>Send Email</span>
                <span className="mt-1 text-lg" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="link"
                className="border border-[#F4F4F2]/25 p-5 transition-colors hover:border-[#FF3B30]"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4F4F2]/55">
                  Direct Email
                </p>
                <p className="mt-2 break-all text-sm font-semibold text-[#F4F4F2]">
                  {PROFILE.email}
                </p>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="border border-[#F4F4F2]/25 p-5 transition-colors hover:border-[#FF3B30]"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4F4F2]/55">
                  GitHub
                </p>
                <p className="mt-2 text-sm font-semibold text-[#F4F4F2]">
                  bhaskar24barmo-stack ↗
                </p>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="border border-[#F4F4F2]/25 p-5 transition-colors hover:border-[#FF3B30]"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4F4F2]/55">
                  LinkedIn
                </p>
                <p className="mt-2 text-sm font-semibold text-[#F4F4F2]">
                  Bhaskar GN ↗
                </p>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="border border-[#F4F4F2]/25 p-5 transition-colors hover:border-[#FF3B30]"
              >
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F4F4F2]/55">
                  Instagram &amp; WhatsApp
                </p>
                <p className="mt-2 text-sm font-semibold text-[#F4F4F2]">
                  @_barmo_24 · +91 86601 24959 ↗
                </p>
              </a>
            </div>

            <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F4F4F2]/20 pt-8 text-xs sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <img
                  src="/logo-me.png"
                  alt="Bhaskar Reddy portrait logo badge"
                  className="h-9 w-9 rounded-full object-contain"
                />
                <span className="font-semibold uppercase tracking-[0.14em]">
                  © Bhaskar Reddy · BARMO
                </span>
                <a
                  href="https://bhaskar-reddy.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="rounded-full border border-[#F4F4F2]/35 px-3 py-1 text-[11px] hover:border-[#FF3B30] hover:text-[#FF3B30]"
                >
                  bhaskar-reddy.in
                </a>
                <Link
                  href="/contact"
                  data-cursor="link"
                  className="rounded-full border border-[#FF3B30] px-3 py-1 text-[11px] text-[#FF3B30] hover:bg-[#FF3B30] hover:text-[#F4F4F2]"
                >
                  Project Quote Form →
                </Link>
              </div>

              <button
                type="button"
                data-cursor="link"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="magnetic rounded-full border border-[#F4F4F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4F4F2] transition-colors hover:border-[#FF3B30] hover:bg-[#FF3B30]"
              >
                Back to top ↑
              </button>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
