import React from "react";
import Image from "next/image";
import useTextAnimate from "@/app/components/useTextAnimate";

export default function Quote() {
  useTextAnimate({ triggerClass: ".text-container" });
  return (
    <section className='my-24 md:my-48'>
      <div className='px-6 md:px-16'>
        <div className='flex flex-col md:flex-row gap-10'>
          <div className='text-container w-full md:px-16'>
            <h3 className='text-3xl md:text-4xl leading-loose font-semibold'>
              &quot;I have worked with Curtis on several renovations ot my
              existing home. He si always available to assist, share proposals
              and a good communicator. I highly recommend him to anyone without
              reservations.&quot;
            </h3>
            <p className='text-lg md:text-xl pt-5'>
              <em>- Mary Wells</em>
            </p>
          </div>
          <Image
            src='/images/join-team-1.jpg'
            alt='Image of house'
            width={900}
            height={300}
            className='w-full h-auto'
          />
        </div>
      </div>
    </section>
  );
}
