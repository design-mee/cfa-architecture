import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Information() {
  return (
    <section className='my-24 md:my-12'>
      <div className=''>
        <div className='flex flex-col md:flex-row items-end md:gap-x-20'>
          <Image
            src={"/images/contact-us-1.png"}
            width={300}
            height={1000}
            alt=''
            className='w-full md:w-5/12 pl-6 md:pl-16'
          />
          <div className='w-full md:w-1/2'>
            <div className='pl-20 mb-12'>
              <p className='text-base md:text-lg font-semibold mb-1'>
                CF Architects
              </p>
              <p className='text-base md:text-lg mb-6'>
                Call us on{" "}
                <Link
                  className='underline font-semibold'
                  href={"tel:+270103000990"}
                >
                  010 300 0990
                </Link>{" "}
                <br />
                Email us on{" "}
                <Link
                  className='underline font-semibold'
                  href={"mailto:info@cfarchitecture.co.za"}
                >
                  info@cfarchitecture.co.za
                </Link>
              </p>
              <p className='text-base md:text-lg font-semibold mb-1'>Address</p>
              <p className='text-base md:text-lg mb-6'>
                Block A Nicol Main Office Park <br />
                2 Bruton Rd
                <br />
                Bryanston
                <br />
                Sandton
                <br />
                2191
              </p>
              <p className='text-base md:text-lg font-semibold mb-1'>Hours</p>
              <p className='text-base md:text-lg'>
                Monday - Friday <br />
                09:00 - 16:30
                <br />
                Closed on Public Holidays
              </p>
            </div>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.3759859327965!2d28.022096899999998!3d-26.053966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950df3fb2db859%3A0xe5c094c10f468a54!2sCF%20Architects!5e0!3m2!1sen!2sza!4v1736131306949!5m2!1sen!2sza'
              width='600'
              height='400'
              loading='lazy'
              className='w-full md:h-[600px]'
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
