import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function CTA() {
  return (
    <section className='my-24 md:mt-48 bg-black'>
      <div className='px-6 md:px-16 py-12 md:py-20 text-white'>
        <div className='flex flex-col md:flex-row gap-20 items-end'>
          <Image
            src={"/images/cta-img.png"}
            alt='Image title'
            width={900}
            height={300}
            className='w-full'
          />
          <div>
            <h2 className='text-4xl md:text-6xl mb-6 md:mb-10 leading-normal font-heading md:pr-12'>
              Are you interested in collaborating with us on a new project?
            </h2>
            <Link
              href={""}
              className='inline-block text-2xl opacity-85 hover:opacity-60 transition-all max-w-sm'
            >
              Schedule an Obligation Free Appointment with Us &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
