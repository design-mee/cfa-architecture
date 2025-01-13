import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function JoinTeam() {
  return (
    <section className='my-24 md:my-48 mx-auto'>
      <div className='flex md:px-16 flex-col-reverse md:flex-row gap-14 items-end'>
        <Image
          src={"/images/join-team-1.jpg"}
          alt='Image-1'
          width={500}
          height={1000}
          className='w-9/12 ml-auto md:w-3/12 h-auto'
        />
        <Image
          src={"/images/join-team-2.jpg"}
          alt='Image-1'
          width={1000}
          height={500}
          className='w-11/12 mr-auto md:w-4/12 h-auto'
        />
        <div className='self-end md:w-4/12 px-6 md:px-0'>
          <h2 className='text-4xl md:text-5xl mb-3 font-heading'>
            Join Our Team
          </h2>
          <p className='text-2xl mb-4 leading-normal'>
            Our contemporary studio embodies a hands-on approach to design and
            home renovations. Our focus lies in crafting spaces that exceed
            expectations, making us a sought-after choice for residential
            architects in Johannesburg.
          </p>
          <Link
            className='group text-2xl hover:opacity-70 transition-all'
            href={""}
          >
            Join Our Team &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
