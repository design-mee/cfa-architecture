"use client";
import React from "react";
import Image from "next/image";
import useTextAnimate from "../components/useTextAnimate";

export default function Quote() {
  // useGSAP(() => {
  //   const quote = document.querySelector(".p-text");
  //   if (!quote) return;

  //   const splitQuote = new SplitText(quote, { type: "words" });

  //   gsap.set(splitQuote.words, {
  //     opacity: 0.15,
  //   });
  //   console.log("Window has loaded");

  //   gsap.to(splitQuote.words, {
  //     opacity: 1,
  //     stagger: 0.3,
  //     scrollTrigger: {
  //       trigger: quote,
  //       start: "top bottom",
  //       end: "bottom +=50%",
  //       scrub: 2,
  //       markers: true,
  //     },
  //   });
  //   return () => splitQuote.revert();
  // }, []);

  useTextAnimate({ triggerClass: ".p-text" });

  return (
    <section className='my-16 md:my-48'>
      <div className='gap-14 md:gap-24 flex flex-col md:flex-row'>
        <div className='w-full md:w-5/12 rounded-bl-[150px] md:rounded-bl-none  md:rounded-t-[350px] overflow-hidden'>
          <Image
            src={"/images/quote-section-1.jpg"}
            alt='Image-1'
            width={"1000"}
            height={"500"}
            className='w-full h-full object-cover pointer-events-none'
          />
        </div>
        <div className='px-6 md:pr-16'>
          <h3 className='inline-block text-2xl !leading-tight max-w-lg font-semibold md:text-5xl p-text'>
            &quot;We believe that our task is to hold your hand, every step of
            the way, and with our team, make it an exciting adventure. Walking
            with you every step of the way.&quot;
          </h3>
          <div>
            <div className='bg-gray-300 h-[1px] w-32 my-6 md:my-12'></div>
            <p className='text-lg md:text-xl leading-normal mb-2 font-bold'>
              Curtis Fleur
            </p>
            <p className='text-lg md:text-xl leading-normal'>
              Founder, CF Architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
