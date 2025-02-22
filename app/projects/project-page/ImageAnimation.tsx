"use client";
import React from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function ImageAnimation() {
  useGSAP(() => {
    gsap.set(".image-1", {
      width: "60%",
    });

    gsap.set(".image-2", {
      width: "33%",
    });

    gsap.to(".image-2", {
      width: "120%",
      scrollTrigger: {
        trigger: ".image-1",
        start: "bottom 85%",
        end: "bottom +=100px",
        scrub: 0.5,
        pin: ".image-container",
      },
    });
  });

  return (
    <section className='my-24 md:my-48'>
      <div className=''>
        <div className='flex gap-6 md:gap-12 items-end image-container'>
          <div className='flex-auto image-1'>
            <Image
              src='/images/hero-2.avif'
              alt='Image 1'
              width={900}
              height={300}
              className='w-full aspect-[3/2] object-cover'
            />
          </div>
          <div className='flex-auto image-2 w-3/12'>
            <Image
              src='/images/hero-2.avif'
              alt='Image 2'
              width={900}
              height={300}
              className='w-full aspect-[3/2] object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
