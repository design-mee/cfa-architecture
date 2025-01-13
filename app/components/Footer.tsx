import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className='mx-auto py-12 px-6 md:px-8'>
      <div className='flex flex-col md:flex-row justify-between mb-6 md:mb-12'>
        <h3 className='text-4xl md:text-5xl mb-6 md:mb-6 max-w-xl'>
          Let&apos;s bring your vision to life.
        </h3>
        <div className='flex flex-col items-start md:items-center gap-3 md:gap-5 md:flex-row pb-12 md:pb-20'>
          <Link className='text-xl' href={""}>
            Instagram
          </Link>
          <Link className='text-xl' href={""}>
            Facebook
          </Link>
          <Link className='text-xl' href={""}>
            LinkedIn
          </Link>
        </div>
      </div>
      <div>
        <p className='text-base'>
          CF Architects © 2025 | All Rights Reserved.{" "}
          <span>Acknowledgements</span>
        </p>
      </div>
    </footer>
  );
}
