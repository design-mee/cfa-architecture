"use client";
import React from "react";
import Image from "next/image";
import CTA from "@/app/hero-components/CTA";
import Quote from "./Quote";
import ImageSlider from "./ImageSlider";
import ImageAnimation from "./ImageAnimation";

export default function Page() {
  return (
    <>
      <section className='relative mb-24 md:mb-24'>
        <Image
          src='/images/hero-2.avif'
          width={1500}
          height={500}
          alt='Project image'
          className='w-full h-screen bg-cover'
        />
        <div className='absolute w-full h-screen top-0 right-0 bg-black opacity-15'></div>
        <h1 className='text-5xl absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 md:text-6xl font-heading text-white'>
          Project Name
        </h1>
      </section>
      <section className='my-24 md:mb-48'>
        <div className='px-6 md:px-16'>
          <div className='grid grid-rows-2 md:grid-rows-1 md:grid-cols-2'>
            <ul>
              <li className='pb-3 md:pb-6'>
                <p className='text-base md:text-lg tracking-wider font-semibold'>
                  LOCATION
                </p>
                <p className='text-lg md:text-xl'>Port Elizabeth</p>
              </li>
              <li className='pb-3 md:pb-6'>
                <p className='text-base md:text-lg tracking-wider font-semibold'>
                  CLIENT
                </p>
                <p className='text-lg md:text-xl'>Private</p>
              </li>
              <li className='pb-3 md:pb-6'>
                <p className='text-base md:text-lg tracking-wider font-semibold'>
                  INTERIORS
                </p>
                <p className='text-lg md:text-xl'>ABC Interiors</p>
              </li>
              <li className='pb-3 md:pb-6'>
                <p className='text-base md:text-lg tracking-wider font-semibold'>
                  CONTRACTOR
                </p>
                <p className='text-lg md:text-xl'>Contractors 123</p>
              </li>
            </ul>
            <p className='text-xl md:text-2xl !leading-loose'>
              Renovating an existing property can be more challenging than
              designing a new home. Listening to the changing needs of the
              client and providing for these needs resulted in undertaking two
              renovations on the same property in a matter of 24 months.
            </p>
          </div>
        </div>
      </section>
      <section className='my-24 md:my-48'>
        <div className='px-6 md:px-16'>
          <Image
            src='/images/hero-3.avif'
            alt='Image of the porch of this project'
            width={1500}
            height={500}
            className='h-auto w-full'
          />
          <p className='text-xl md:text-2xl font-medium pt-6 md:pt-12'>
            Renovating an existing property can be more challenging than
            designing a new home. Listening to the changing needs of the client
            and providing for these needs resulted in undertaking two
            renovations on the same property in a matter of 24 months.
          </p>
        </div>
      </section>
      <ImageAnimation />
      <Quote />
      <ImageSlider />
      <CTA />
    </>
  );
}
