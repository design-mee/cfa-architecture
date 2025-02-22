import React from "react";
import Image from "next/image";

export default function ImageSlider() {
  return (
    <section className='my-24 md:my-48'>
      <div className='px-6 md:px-16'>
        <div className='flex flex-nowrap gap-10 overflow-x-scroll overflow-y-hidden'>
          <div className='w-[300px] h-[500px] flex-none'>
            <p className='text-2xl font-semibold tracking-wider pb-2 md:pb-4 md:text-3xl '>
              01
            </p>
            <Image
              src='/images/join-team-1.jpg'
              alt='Image'
              width={200}
              height={600}
              className='w-full h-full object-cover'
            />
          </div>
          <div className='w-[300px] h-[500px] flex-none'>
            <p className='text-2xl font-semibold tracking-wider pb-2 md:pb-4 md:text-3xl '>
              02
            </p>
            <Image
              src='/images/join-team-1.jpg'
              alt='Image'
              width={200}
              height={600}
              className='w-full h-full object-cover'
            />
          </div>
          <div className='w-[300px] h-[500px] flex-none'>
            <p className='text-2xl font-semibold tracking-wider pb-2 md:pb-4 md:text-3xl '>
              03
            </p>
            <Image
              src='/images/join-team-1.jpg'
              alt='Image'
              width={200}
              height={600}
              className='w-full h-ful object-cover'
            />
          </div>
          <div className='w-[300px] h-[500px] flex-none'>
            <p className='text-2xl font-semibold tracking-wider pb-2 md:pb-4 md:text-3xl '>
              04
            </p>
            <Image
              src='/images/join-team-1.jpg'
              alt='Image'
              width={200}
              height={600}
              className='w-full h-full object-cover'
            />
          </div>
          <div className='w-[300px] h-[500px] flex-none'>
            <p className='text-2xl font-semibold tracking-wider pb-2 md:pb-4 md:text-3xl '>
              05
            </p>
            <Image
              src='/images/join-team-1.jpg'
              alt='Image'
              width={200}
              height={600}
              className='w-full h-full object-cover'
            />
          </div>
        </div>
      </div>
    </section>
  );
}
