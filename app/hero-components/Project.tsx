import React from "react";
import Image from "next/image";

export default function Project() {
  return (
    <section className='px-6 md:px-16 mx-auto my-8 md:my-20'>
      <div>
        <div className='flex flex-col md:flex-row items-start md:gap-6'>
          <div className='md:w-7/12 mb-7 md:mb-20 group'>
            <div className='w-full h-full relative'>
              <Image
                src={"/images/project-1.png"}
                width={1000}
                height={500}
                alt='project-img-1'
                className='w-full mb-[15px] md:mb-5'
              />
              <div className='bg-black opacity-0 w-full h-full absolute top-0 right-0 group-hover:opacity-20 group-active:opacity-20 transition-all duration-500'></div>
            </div>
            <h3 className='mb-[2px] font-medium text-lg md:mb-2 md:text-2xl'>
              Marina House
            </h3>
            <p className='text-sm md:text-lg '>
              A beautiful little home sitting on the Qeberga Marina.
            </p>
          </div>
          <div className='md:w-5/12 mb-7 md:mb-20 group'>
            <div className='w-full h-full relative'>
              <Image
                src={"/images/hero-1.jpg"}
                width={1000}
                height={500}
                alt='project-img-1'
                className='w-full mb-[15px] md:mb-5'
              />
              <div className='bg-black opacity-0 w-full h-full absolute top-0 right-0 group-hover:opacity-20 group-active:opacity-20 transition-all duration-500'></div>
            </div>
            <h3 className='mb-[2px] md:mb-2 font-medium text-lg text-black md:text-2xl'>
              Project Name
            </h3>
            <p className='text-sm md:text-lg '>Project Description</p>
          </div>
        </div>
      </div>
    </section>
  );
}
