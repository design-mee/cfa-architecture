"use client";
import Link from "next/link";
import React from "react";
import useTextAnimate from "../components/useTextAnimate";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

export default function DoubleText() {
  useTextAnimate({ triggerClass: ".p-1" });

  useGSAP(() => {
    gsap.set(".paragraph", {
      opacity: 0.15,
    });

    gsap.to(".paragraph", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".paragraph",
        start: "top 80%",
        end: "top 50%",
        scrub: true,
      },
    });
  });

  return (
    <section className='flex flex-col md:flex-row justify-center gap-8 md:gap-20 my-24 md:my-40  max-w-7xl mx-auto px-6'>
      <h2 className='inline-block text-4xl !leading-tight max-w-xl font-semibold mx-auto pr-16 md:pr-0 md:text-5xl md:mb-0 md:pb-10 p-1'>
        We stand for quality and design. Through an integral approach we tailor
        your experience to your needs.
      </h2>
      <div className='self-end pl-6 paragraph'>
        <p className='!leading-loose text-lg md:text-2xl'>
          For over 19 years we have been creating environments where people can
          live, work and meet. Together with our clients we conceive, design and
          realise high-quality buildings, villas, interiors and landscapes.
        </p>
        <Link
          className='inline-block font-medium mt-12 text-xl md:text-2xl'
          href={"./about-us"}
        >
          About us &rarr;
        </Link>
      </div>
    </section>
  );
}
