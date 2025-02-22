import React from "react";
import Image from "next/image";
import Awards from "../hero-components/Awards";
import OurProjects from "./OurProjects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CF Architects | About us",
  description:
    "Learn more about CF Architects, our story, and why we are one of the best architects in Johannesburg",
  openGraph: {
    title: "CF Architects | About us",
    description:
      "Learn more about CF Architects, our story, and why we are one of the best architects in Johannesburg",
  },
};

export default function Page() {
  return (
    <>
      <section className='mt-48 mx-auto'>
        <div className='md:px-16'>
          <div className='mb-[75px] md:mb-36 px-6'>
            <h2 className='text-4xl mb-10 max-w-xl !leading-tight font-semibold md:text-5xl md:mb-14'>
              We have a passion for architecture, and bringing your dreams to
              life.
            </h2>
            <p className='text-xl md:text-2xl max-w-3xl !leading-normal'>
              We strive to create inspiring buildings, spaces and places,
              influenced by the site, your requirements and sustainable design
              practices.
            </p>
          </div>
          <div className='flex flex-col md:flex-row md:gap-32 md:items-end'>
            <div className='md:w-1/2 mb-12 md:mb-0'>
              <p className='md:hidden text-xl md:text-2xl max-w-3xl !leading-loose mb-8 px-6 '>
                Nestled in the heart of Sandton&apos;s suburbia, Bryanston, our
                contemporary architect&apos;s studio embodies a strong hands-on
                and turn-key approach to any design project, no matter the
                scale.
              </p>
              <h3 className='text-3xl mb-12 px-6 !leading-normal font-semibold md:px-0 md:text-4xl md:mb-12 md:pr-12'>
                Driven by the pursuit to design better, more innovative homes,
                where families are created, and friends come together.
              </h3>
              <Image
                src={"/images/about-us-1.png"}
                alt='About us Image 1'
                width={500}
                height={500}
                className='ml-auto md:ml-auto w-9/12 md:w-full h-auto'
              />
            </div>
            <div className='md:w-1/2'>
              <p className='hidden md:block text-xl md:text-2xl max-w-3xl !leading-loose mb-3'>
                Nestled in the heart of Johannesburg, specifically Bryanston and
                Sandton, our contemporary architect studio embodies a hands-on
                approach to design and home renovations.
              </p>
              <Image
                src={"/images/about-us-2.png"}
                alt='About us Image 1'
                width={300}
                height={900}
                className='w-10/12 h-auto mr-auto md:w-full md:ml-auto'
              />
            </div>
          </div>
        </div>
      </section>
      <Awards />
      <OurProjects />
    </>
  );
}
