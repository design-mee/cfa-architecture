import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function Awards() {
  return (
    <section className='my-24 md:my-48'>
      <div className='px-6 md:px-16 mx-auto'>
        <h2 className='text-4xl md:text-5xl font-heading mb-10'>
          Awards and Publications
        </h2>
        <div className='group'>
          <Link
            href={"#"}
            className='flex gap-10 items-center py-10 border-b border-b-gray-300 hover:group-hover:opacity-100 group-hover:opacity-60 transition-all'
          >
            <Image
              src={"/images/awards-img-1.png"}
              alt='img-title'
              width={300}
              height={200}
              className='w-1/12'
            />
            <div>
              <h6 className='text-xs tracking-widest'>ARTICLE</h6>
              <p className='text-xl'>
                Outdoor Room Design Trends: Creating Inviting Extensions in the
                Indoors
              </p>
            </div>
          </Link>
          <Link
            href={""}
            className='flex gap-10 items-center py-10 border-b border-b-gray-300 hover:group-hover:opacity-100 group-hover:opacity-60 transition-all'
          >
            <Image
              src={"/images/awards-img-1.png"}
              alt='img-title'
              width={300}
              height={200}
              className='w-1/12'
            />
            <div>
              <h6 className='text-xs tracking-widest'>ARTICLE</h6>
              <p className='text-xl'>
                Outdoor Room Design Trends: Creating Inviting Extensions in the
                Indoors
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
