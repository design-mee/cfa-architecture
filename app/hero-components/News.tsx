import React from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function News() {
  return (
    <section className='my-24 md:my-48'>
      <div className=''>
        <Marquee
          pauseOnHover={true}
          direction='left'
          speed={150}
          className='mb-4'
        >
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-2.avif"}
              alt='News/Blog 1'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 1</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-2.avif"}
              alt='News/Blog 2'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 2</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-2.avif"}
              alt='News/Blog 3'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 3</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 4'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 4</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
        </Marquee>
        <Marquee
          pauseOnHover={true}
          direction='left'
          speed={70}
          className='mb-4'
        >
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 1'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 1</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 2'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 2</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 3'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 3</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 4'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 4</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
        </Marquee>
        <Marquee pauseOnHover={true} direction='left' speed={100}>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 1'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 1</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 2'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 2</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 3'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 3</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
          <div className='flex gap-5 items-center pr-5'>
            <Image
              src={"/images/hero-section-3/project-4.avif"}
              alt='News/Blog 4'
              width={1000}
              height={500}
              className='w-auto h-24'
            />
            <div>
              <h5 className='text-2xl'>News/Blog Title 4</h5>
              <p className='text-sm'>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Voluptate quisquam, sequi obcaecati{" "}
              </p>
            </div>
          </div>
        </Marquee>
      </div>
    </section>
  );
}
