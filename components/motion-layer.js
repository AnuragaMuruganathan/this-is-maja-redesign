"use client";

import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger, CustomEase);

export default function MotionLayer() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    CustomEase.create("maja-out", "0.23,1,0.32,1");
    const media = gsap.matchMedia();
    const heroItems = gsap.utils.toArray("[data-hero-rise]");

    gsap.from(heroItems, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      delay: 0.1,
      ease: "maja-out",
      clearProps: "transform,opacity",
    });

    gsap.fromTo(
      "[data-hero-media]",
      { scale: 1.03 },
      { scale: 1, duration: 1.2, ease: "maja-out", clearProps: "transform" },
    );

    gsap.to("[data-hero-media]", {
      yPercent: 6,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      },
    });

    gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
      const items = group.querySelectorAll("[data-reveal]");
      const bounds = group.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) return;

      gsap.from(items, {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "maja-out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: group,
          start: "top 88%",
          once: true,
        },
      });
    });

    gsap.utils.toArray("[data-image-frame]").forEach((frame) => {
      gsap.from(frame, {
        scale: 0.97,
        opacity: 0,
        duration: 0.85,
        ease: "maja-out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: frame,
          start: "top 92%",
          once: true,
        },
      });
    });

    media.add("(min-width: 761px)", () => {
      const studioImages = gsap.utils.toArray("[data-studio-image]");
      if (studioImages.length !== 2) return;

      gsap.set(studioImages[1], { opacity: 1, clipPath: "inset(0 0 0 100%)" });
      const studioReveal = gsap.timeline({
        scrollTrigger: {
          trigger: ".studio",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
      studioReveal.to(studioImages[1], {
        clipPath: "inset(0 0 0 0%)",
        duration: 1,
        ease: "none",
      });
    });

    let refreshTimer;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    document.fonts.ready.then(scheduleRefresh);

    const failsafe = window.setTimeout(() => {
      gsap.set(heroItems, { clearProps: "transform,opacity" });
    }, 1800);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      media.revert();
    };
  }, []);

  return null;
}
