"use client";

import React from "react";
import Link from "next/link";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function Services() {
  // useEffect(function () {
  //   const servicesSection = document.querySelector<HTMLElement>(".services");
  //   const cursor = document.querySelector<HTMLElement>(".cursor");
  //   const hoverables = document.querySelectorAll<HTMLElement>(".hoverable");

  //   gsap.set(cursor, {
  //     xPercent: -50,
  //     yPercent: -50,
  //   });

  //   const hoverTween = gsap.to(cursor, {
  //     scale: 2,
  //     duration: 0.3,
  //     paused: true,
  //   });

  //   const xTo = gsap.quickTo(cursor, "x", { duration: 0.3 });
  //   const yTo = gsap.quickTo(cursor, "y", { duration: 0.3 });

  //   hoverables?.forEach((hoverable) => {
  //     hoverable.addEventListener("mouseenter", () => {
  //       hoverTween.play();
  //     });
  //     hoverable.addEventListener("mouseleave", () => {
  //       hoverTween.reverse();
  //     });
  //   });

  //   servicesSection?.addEventListener("mousemove", (e) => {
  //     const containerRect = servicesSection?.getBoundingClientRect;
  //     const mouseX = e.clientX - containerRect().left;
  //     const mouseY = e.clientX - containerRect().top;

  //     const buttonWidth = cursor?.offsetWidth;
  //     const buttonHeight = cursor?.offsetHeight;

  //     const buttonX = mouseX - buttonWidth / 2;
  //     const buttonY = mouseY - buttonHeight / 2;

  //     const maxButtonX = containerRect().left - buttonWidth;
  //     const maxButtonY = containerRect().top - buttonHeight;

  //     xTo(Math.min(Math.max(buttonX, 0), maxButtonX));
  //     yTo(Math.min(Math.max(buttonY, 0), maxButtonY));
  //   });

  //   return servicesSection?.removeEventListener("mousemove", (e) => {
  //     const containerRect = servicesSection?.getBoundingClientRect;
  //     const mouseX = e.clientX - containerRect().left;
  //     const mouseY = e.clientX - containerRect().top;

  //     const buttonWidth = cursor?.offsetWidth;
  //     const buttonHeight = cursor?.offsetHeight;

  //     const buttonX = mouseX - buttonWidth / 2;
  //     const buttonY = mouseY - buttonHeight / 2;

  //     const maxButtonX = containerRect().left - buttonWidth;
  //     const maxButtonY = containerRect().top - buttonHeight;

  //     xTo(Math.min(Math.max(buttonX, 0), maxButtonX));
  //     yTo(Math.min(Math.max(buttonY, 0), maxButtonY));
  //   });
  // });

  useEffect(() => {
    const servicesSection = document.querySelector<HTMLElement>(".services");
    const cursor = document.querySelector<HTMLElement>(".cursor");
    const hoverables = document.querySelectorAll<HTMLElement>(".hoverable");

    // Initialize GSAP animations
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
    });

    const hoverTween = gsap.to(cursor, {
      scale: 2,
      duration: 0.3,
      paused: true,
    });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.3 });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.3 });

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

    // Cleanup function
    return () => {
      servicesSection?.removeEventListener("mousemove", onMouseMove);
      hoverables?.forEach((hoverable) => {
        hoverable.removeEventListener("mouseenter", () => hoverTween.play());
        hoverable.removeEventListener("mouseleave", () => hoverTween.reverse());
      });
    };
  }, []);

  return (
    <section className='services relative cursor-none'>
      <div className='cursor pointer-events-none absolute mix-blend-difference z-[1000] rounded-full h-[100px] w-[100px] bg-white'></div>
      <div className='my-24 md:my-48 bg-black'>
        <div className='py-12 px-4 md:px-16 md:py-24'>
          <h2 className='text-4xl mb-12 md:text-5xl font-heading text-white'>
            Our Services
          </h2>
          <div className='group flex flex-col gap-y-4'>
            <Link
              className='inline-block text-xl md:text-3xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Design Consultation &rarr;
            </Link>
            <Link
              className='inline-block text-xl md:text-3xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Design Consultation &rarr;
            </Link>
            <Link
              className='inline-block text-xl md:text-3xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Design Consultation &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
