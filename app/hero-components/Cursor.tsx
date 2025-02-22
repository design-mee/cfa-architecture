"use client";
import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Cursor() {
  useGSAP(() => {
    const servicesSection = document.querySelector<HTMLElement>(".services");
    const cursor = document.querySelector<HTMLElement>(".cursor");
    const hoverables = document.querySelectorAll<HTMLElement>(".hoverable");

    // Initialize GSAP animations
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      scale: 0,
    });

    const hoverTween = gsap.to(cursor, {
      scale: 2,
      duration: 0.3,
      paused: true,
    });

    const onEnter = () =>
      gsap.to(cursor, {
        scale: 1,
        duration: 0.6,
        // paused: true,
      });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.3 });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.3 });

    servicesSection?.addEventListener("mouseenter", onEnter);

    // Hover effects for hoverables
    hoverables?.forEach((hoverable) => {
      const onMouseEnter = () => hoverTween.play();
      const onMouseLeave = () => hoverTween.reverse();

      hoverable.addEventListener("mouseenter", onMouseEnter);
      hoverable.addEventListener("mouseleave", onMouseLeave);
    });

    // Mousemove event callback
    const onMouseMove = (e: MouseEvent) => {
      const containerRect = servicesSection?.getBoundingClientRect();
      if (!containerRect || !cursor) return;

      const mouseX = e.clientX - containerRect.left;
      const mouseY = e.clientY - containerRect.top;

      const buttonX = mouseX;
      const buttonY = mouseY;

      const maxButtonX = containerRect.width;
      const maxButtonY = containerRect.height;

      xTo(Math.min(Math.max(buttonX, 0), maxButtonX));
      yTo(Math.min(Math.max(buttonY, 0), maxButtonY));
    };

    // Add mousemove listener
    servicesSection?.addEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <div className='cursor pointer-events-none absolute mix-blend-difference z-[1000] rounded-full h-[100px] w-[100px] bg-white'></div>
  );
}
