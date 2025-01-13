import React from "react";
import ContactButton from "./ContactButton";

export default function Heading() {
  return (
    <section className='my-24 md:mt-48 md:mb-12'>
      <div className='px-6 md:px-16'>
        <h2 className='text-4xl md:text-5xl mb-7 max-w-lg font-semibold'>
          Let&apos;s get to know each other
        </h2>
        <p className='text-lg !leading-normal max-w-xl mb-14 md:text-2xl '>
          We would like to invite you for a no-obligation introductory meeting
          where we will listen to your desires and provide you with more
          information to help you understand the construction costs and the
          design process. Let us help you make it a beautiful reality.
        </p>
        <ContactButton />
      </div>
    </section>
  );
}
