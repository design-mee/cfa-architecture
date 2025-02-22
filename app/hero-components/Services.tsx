import React from "react";
import Link from "next/link";
import Cursor from "./Cursor";

export default function Services() {
  return (
    <section className='services relative cursor-none'>
      <Cursor />
      <div className='my-24 md:my-48 bg-black'>
        <div className='py-12 px-4 md:px-16 md:py-24'>
          <h2 className='text-4xl mb-12 md:text-5xl font-heading text-white'>
            Our Services
          </h2>
          <div className='group flex flex-col gap-y-8'>
            <Link
              className='inline-block text-xl md:text-4xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Residential Architecture &rarr;
            </Link>
            <Link
              className='inline-block text-xl md:text-4xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Home Modifications &rarr;
            </Link>
            <Link
              className='inline-block text-xl md:text-4xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Concept Design Proposals &rarr;
            </Link>
            <Link
              className='inline-block text-xl md:text-4xl w-fit text-white hover:group-hover:opacity-100 group-hover:opacity-50 transition-all hoverable'
              href={"#"}
            >
              Interior Design &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
