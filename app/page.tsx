import Image from "next/image";
import Project from "./hero-components/Project";
import Quote from "./hero-components/Quote";
import News from "./hero-components/News";
import Services from "./hero-components/Services";
import JoinTeam from "./hero-components/JoinTeam";
import Awards from "./hero-components/Awards";
import CTA from "./hero-components/CTA";
import DoubleText from "./hero-components/DoubleText";

export default function Home() {
  return (
    <>
      <section>
        <div className='flex flex-col md:flex-row items-center content-evenly h-screen group/image'>
          <div className='group/text relative w-full h-3/6 group-hover/image:h-1/6 hover:group-hover/image:h-3/6 md:w-3/6 md:h-screen md:hover:w-3/6 md:group-hover/image:w-1/6 md:group-hover/image:h-screen md:hover:group-hover/image:h-screen md:hover:group-hover/image:w-3/6 transition-all '>
            <Image
              src='/images/hero-1.jpg'
              alt='Hero 1'
              height={500}
              width={1000}
              className='object-cover w-full h-full md:h-screen transition-all duration-500 -z-10'
            />
            <div>
              <h1 className='text-white absolute bottom-5 left-6 md:bottom-10 md:left-10 text-5xl md:text-7xl group-hover/image:invisible z-10 font-heading'>
                Residential
              </h1>
              {/* <h1 className='absolute bottom-10 left-10 text-7xl group-hover/image:-rotate-90 group-hover/text:rotate-0 group-hover/image:bottom-40 group-hover/image:-left-28 transition-all duration-500 z-10'>
                Residential
              </h1> */}
              <h1 className='text-white hidden absolute bottom-5 left-6 md:-bottom-12  text-5xl md:text-7xl md:-rotate-90 group-hover/text:block group-hover/image:block group-hover/text:rotate-0 md:group-hover/text:bottom-10 md:group-hover/text:left-10 transition-all duration-500 z-10 font-heading origin-top-left'>
                Residential
              </h1>
              <p></p>
            </div>
          </div>

          <div className='relative group/text w-full h-1/6 group-hover/image:h-1/6 hover:group-hover/image:h-3/6 md:w-1/6 md:h-screen md:hover:w-3/6 md:group-hover:w-1/6 md:group-hover/image:h-screen md:hover:group-hover/image:h-screen md:hover:group-hover:w-3/6 transition-all'>
            <Image
              src='/images/hero-3.avif'
              alt='Hero 1'
              height={500}
              width={1000}
              className='object-cover w-full h-full md:h-screen transition-all duration-500'
            />
            <div className='absolute text-white bottom-5 left-6 text-5xl md:-bottom-12  md:text-7xl md:-rotate-90 md:group-hover/text:rotate-0 md:group-hover/text:bottom-10 md:group-hover/text:left-10 transition-all duration-500 z-10 origin-top-left'>
              <h1 className='font-heading'>Apartment</h1>
              <p></p>
            </div>
          </div>
          <div className='relative group/text w-full h-1/6 group-hover/image:h-1/6 hover:group-hover/image:h-3/6 md:w-1/6 md:h-screen md:hover:w-3/6 md:group-hover:w-1/6 md:group-hover/image:h-screen md:hover:group-hover/image:h-screen md:hover:group-hover:w-3/6 transition-all'>
            <Image
              src='/images/project-1.png'
              alt='Hero 1'
              height={500}
              width={1000}
              className='object-cover w-full h-full md:h-screen transition-all duration-500'
            />
            <div className='absolute text-white bottom-5 left-6 text-5xl md:-bottom-12  md:text-7xl md:-rotate-90 md:group-hover/text:rotate-0 md:group-hover/text:bottom-10 md:group-hover/text:left-10 transition-all duration-500 z-10 origin-top-left'>
              <h1 className='font-heading'>Townhouses</h1>
              <p></p>
            </div>
          </div>
          <div className='relative group/text w-full h-1/6 group-hover/image:h-1/6 hover:group-hover/image:h-3/6 md:w-1/6 md:h-screen md:hover:w-3/6 md:group-hover:w-1/6 md:group-hover/image:h-screen md:hover:group-hover/image:h-screen md:hover:group-hover:w-3/6 transition-all'>
            <Image
              src='/images/hero-2.avif'
              alt='Hero 1'
              height={500}
              width={1000}
              className='object-cover w-full h-full md:h-screen transition-all duration-500'
            />
            <div className='absolute text-white bottom-5 left-6 text-5xl md:-bottom-12  md:text-7xl md:-rotate-90 md:group-hover/text:rotate-0 md:group-hover/text:bottom-10 md:group-hover/text:left-10 transition-all duration-500 z-10 origin-top-left'>
              <h1 className='font-heading'>Modifactions</h1>
              <p></p>
            </div>
          </div>
        </div>
      </section>

      <DoubleText />
      <Project />
      <Quote />
      <News />
      <Services />
      <JoinTeam />
      <Awards />
      <CTA />
    </>
  );
}
