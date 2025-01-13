import React from "react";
import Link from "next/link";
import styles from "./new.module.css";

export default function OurProjects() {
  return (
    <section className='aspect-[6/5] md:aspect-landscape md:min-h-[calc(100vh_-_6.5rem)] w-full my-24 md:my-48 md:mt-0  flex items-center justify-center relative'>
      <div className='pointer-events-none text-center relative z-50 rem:px-15 md:px-0 max-w-3xl'>
        <h3 className='mb-0 whitespace-pre-line text-4xl font-heading md:text-5xl'>
          Our Projects
        </h3>
      </div>
      <div className='absolute inset-0'>
        <Link
          href='#'
          className='aspect-landscape w-[26.75%] absolute top-[6.3%] left-0 md:left-[6.9%] group overflow-hidden'
        >
          <img
            src={"/images/hero-section-3/project-4.avif"}
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
        <Link
          href='#'
          className='aspect-portrait w-[17.5%] absolute top-0 left-[52%] group overflow-hidden'
        >
          <img
            src='/images/hero-section-3/project-7.avif'
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
        <Link
          href='#'
          className='aspect-portrait w-[26.3%] absolute right-0 top-[20.6%] group overflow-hidden'
        >
          <img
            src='/images/hero-section-3/project-9.avif'
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
        <Link
          href='#'
          className='aspect-portrait w-[16.9%] absolute top-[55%] md:top-[41%] left-[18.3%] z-10 group overflow-hidden'
        >
          <img
            src='/images/hero-section-3/project-2.avif'
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
        <Link
          href='#'
          className='aspect-landscape w-[26.8%] absolute bottom-[7%] left-0 group overflow-hidden'
        >
          <img
            src='/images/hero-section-3/project-8.avif'
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
        <Link
          href='#'
          className='aspect-landscape w-[40.1%] absolute left-[43.1%] bottom-0 group overflow-hidden'
        >
          <img
            src='/images/hero-section-3/project-5.avif'
            className={`w-full h-full object-cover absolute top-0 left-0 pointer-events-none ${styles.teleportOrigin} group-hover:scale-110`}
          />
        </Link>
        {/*  */}
      </div>
    </section>
  );
}
