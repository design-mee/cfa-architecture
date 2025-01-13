"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export default function Services() {
  useEffect(function () {
    const servicesSection = document.querySelector<HTMLElement>(".services");

    gsap.set(".cursor", { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(".cursor", "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(".cursor", "y", { duration: 0.6, ease: "power3" });

    servicesSection?.addEventListener("mousemove", (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
    return servicesSection?.removeEventListener("mousemove", (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
  });
  return (
    <section className='relative h-fit services'>
      <div className='cursor pointer-events-none fixed top-0 left-0 mix-blend-difference z-[1000] rounded-full h-24 w-24 bg-white'></div>
      <div className='my-24 md:my-48 bg-black'>
        <div className='py-12 px-4 md:px-16 md:py-24'>
          <h2 className='text-4xl mb-12 md:text-5xl font-heading text-white'>
            Our Services
          </h2>
          <div className='group'>
            <Link
              className='block text-xl md:text-3xl mb-6 text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Design Consultation &rarr;
            </Link>
            <Link
              className='block text-xl md:text-3xl mb-6 text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Project Management &rarr;
            </Link>
            <Link
              className='block text-xl md:text-3xl mb-6 text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Installation Services &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
