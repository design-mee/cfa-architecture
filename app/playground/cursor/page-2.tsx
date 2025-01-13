"use client";

import Cursor from "./Cursor";

const Home = () => {
  return (
    <>
      <div className='relative flex h-screen services'>
        {/* Custom Cursor */}
        <Cursor />
        {/* Left Section */}
        <div className='flex flex-col justify-center items-center h-full w-1/2 bg-black text-white font-mono'>
          <h1 className='text-4xl mb-4'>Hello</h1>
          <p className='mb-2'>Check out this link:</p>
          <a href='#' className='hoverable border-b-2 border-white py-2'>
            Hover meh
          </a>
        </div>

        {/* Right Section */}
      </div>
      <div className='h-screen bbg-blue'></div>
    </>
  );
};

export default Home;
