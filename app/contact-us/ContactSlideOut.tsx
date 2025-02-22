"use client";
import React from "react";

type Params = {
  open: boolean;
  onSetOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function ContactSlideOut({ open, onSetOpen }: Params) {
  return (
    <section
      className={`w-full h-full fixed top-0 right-0 z-[999] ${
        open
          ? "opaciy-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }transition-all`}
    >
      <div
        onClick={() => onSetOpen((e: boolean) => !e)}
        className={`absolute w-full h-full top-0 left-0 bg-black ${
          open
            ? "bg-opacity-40 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        } transition-all duration-500`}
      ></div>
      <div
        className={`ml-auto relative w-full md:w-9/12 bg-white pb-28 ${
          open ? "translate-x-0" : "translate-x-full"
        } transition-all duration-1000 delay-300`}
      >
        <div
          className={`w-full overflow-y-scroll h-screen relative top-0 right-0`}
        >
          <button onClick={() => onSetOpen((e: boolean) => !e)}>
            <svg
              className='absolute top-5 right-5 md:top-12 md:right-12 fill-black'
              xmlns='http://www.w3.org/2000/svg'
              width='32'
              height='32'
              viewBox='0 0 512 512'
            >
              <polygon points='400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49' />
            </svg>
          </button>
          {/* Form Content */}
          <div className='my-12 md:my-24'>
            <div className='px-10 md:px-20'>
              <h2 className='text-4xl md:text-5xl font-semibold mb-10'>
                No Obligation Introduction
              </h2>
              <p className='text-base md:text-lg !leading-loose'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Veritatis commodi doloremque veniam quis officiis quo hic dolore
                harum, neque natus laudantium, deserunt nesciunt error. Fuga
                optio quasi soluta ipsum omnis.
              </p>
              {/* Form */}
              <div className='mt-5 mb-6 md:mt-10 md:mb-12 max-w-md'>
                <div className='border-b border-b-slate-400 mb-12'>
                  <input
                    className='w-full px-2 border-0 text-sm md:text-base py-4 bg-transparent placeholder:text-slate-500 focus:border-0 focus:outline-none focus:text-black'
                    type='text'
                    id='name'
                    placeholder='Your name *'
                    required
                  />
                </div>
                <div className='border-b border-b-slate-400 mb-12'>
                  <input
                    className='w-full px-2 border-0 text-sm md:text-base py-4 bg-transparent placeholder:text-slate-500 focus:border-0 focus:outline-none focus:text-black'
                    type='text'
                    id='email'
                    placeholder='Your email address *'
                    required
                  />
                </div>
                <div className='border-b border-b-slate-400 mb-12'>
                  <input
                    className='w-full px-2 border-0 text-sm md:text-base py-4 bg-transparent placeholder:text-slate-500 focus:border-0 focus:outline-none focus:text-black'
                    type='text'
                    id='number'
                    placeholder='Your phone number *'
                    required
                  />
                </div>
                <button
                  className='text-base md:text-lg font-semibold hover:opacity-60 hover:translate-x-2 transition-all mt-6'
                  type='submit'
                >
                  Submit &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
