"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedin,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const checked = menuOpen;

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const toggleLogo = () => {
    console.log("Open Sesame");
    if (menuOpen) setMenuOpen((prev) => !prev);
  };

  return (
    <header className='px-6 md:px-8 bg-transparent block fixed top-0 left-0 z-[999] w-full'>
      <div className='flex items-center justify-between py-6'>
        <Link onClick={toggleLogo} href={"/"} className='cursor-pointer'>
          <Image
            width={500}
            height={500}
            src={"/images/logo.png"}
            alt='SSS'
            className='w-28 h-auto'
          />
        </Link>
        {/* <svg
          viewBox='0 0 502.13 96'
          fill='currentColor'
          height='35px'
          width='183px'
          className={`${menuOpen ? `text-black` : `text-white`}`}
        >
          <g>
            <path d='M104,10h19.69c7.38,0,13,1.73,17.21,4.84s6,7.61,6,13.49-2.11,10.37-6,13.48C137,45.27,131.07,47,123.34,47H110V80h-6Zm6,4V42h13c6,0,10.18-1.38,13.34-3.8s4.56-5.88,4.56-10.37c0-4.15-1.4-7.61-4.56-10S129,14,123.34,14Z'></path>{" "}
            <path d='M210,10.14v38c0,8.69-2.12,15.29-6.71,20.16s-10.23,7-17.29,7a23.56,23.56,0,0,1-17.29-7C164.12,63.81,162,57.2,162,48.86V20.6L156,9.52V49.2c0,9.74,2.83,17.4,8.13,23q8.48,8.36,21.19,8.35c8.84,0,15.9-2.78,21.55-8.35s8.13-13.57,8.13-24V20Z'></path>{" "}
            <path d='M230,10h18c7.78-.16,13.44,1.58,17.33,4.71a16.33,16.33,0,0,1,6,13.24c0,8-4.6,13.58-13.44,17.06,2.48,1,5.66,4.53,9.55,10.79L283.39,80h-7.2L264,61.09c-4.19-6.18-7.33-10.31-9.42-11.68C252.45,47.69,249,47,244.42,47H235V80h-5Zm5,4.65V42h11.6c6,0,10.55-1,13.71-3.46s4.57-5.89,4.57-10a12.25,12.25,0,0,0-4.92-10C256.79,16,252.22,15,246.25,15H235Z'></path>{" "}
            <path d='M324.05,75.65c-9.19,0-17-2.78-22.63-8.7-6-5.92-8.84-13.24-8.84-21.94s2.83-16.37,8.84-21.94c5.66-6.27,13.09-9,21.93-9,8.13,0,16.62,2.09,25.46,6.61L344.92,13a57.28,57.28,0,0,0-20.87-4.18,36.62,36.62,0,0,0-26.16,10.45c-7.43,7-11,15.32-11,25.77,0,10.1,3.53,18.8,11,25.42,7.07,7,16.26,10.1,26.87,10.1a52.08,52.08,0,0,0,25.11-6.62L347,69.73C338.55,73.56,331.13,75.65,324.05,75.65Z'></path>{" "}
            <path d='M365,75V47h32.61l-2.13-5H365V15h33.67l-2.48-5H360V79h37l-2.34-4Z'></path>{" "}
            <path d='M417,75V22l-6-9.66V79h43.13l-2.63-4Z'></path>{" "}
            <path d='M459,79h43.13l-2.63-4H465V22l-6-9.66Z'></path>
          </g>{" "}
          <g className='logo__icon'>
            <path d='M0,0V96H2V2H67V96h2V0Z'></path>{" "}
            <path d='M9,9V81h2V11H59V81h2V9Z'></path>{" "}
            <path d='M17,17V65h1V18H51V65h1V17Z'></path>
          </g>
        </svg> */}
        <div className='flex items-center gap-4'>
          <label
            className={`btn btn-circle swap swap-rotate bg-transparent border-none hover:bg-transparent shadow-none text-black  `}
          >
            {/* this hidden checkbox controls the state */}
            <input
              type='checkbox'
              checked={checked}
              onChange={() => {}}
              onClick={toggleMenu}
            />

            {/* hamburger icon */}
            <svg
              className={`swap-off fill-current mix-blend-difference`}
              xmlns='http://www.w3.org/2000/svg'
              width='32'
              height='32'
              viewBox='0 0 512 512'
            >
              <path d='M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z' />
            </svg>

            {/* close icon */}
            <svg
              className={`swap-on fill-current`}
              xmlns='http://www.w3.org/2000/svg'
              width='32'
              height='32'
              viewBox='0 0 512 512'
            >
              <polygon points='400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49' />
            </svg>
          </label>
        </div>
      </div>

      {/* Overlay Menu */}
      <div
        className={`fixed inset-0 h-full bg-white transform ${
          menuOpen ? "translate-y-0" : "-translate-y-full"
        } transition-transform duration-500 -z-10`}
      >
        <nav className='pt-36 pb-16 px-8 md:pl-44 md:pr-10 h-full overflow-y-scroll md:overflow-y-hidden'>
          <div className='flex-1 flex flex-col justify-between gap-x-8 gap-y-8 w-full h-full'>
            <ul className='text-black hover:text-gray-400 transition-all text-left md:grid md:grid-cols-2 gap-y-8'>
              <li>
                <Link
                  onClick={toggleMenu}
                  className='text-inherit font-heading !leading-normal hover:text-black text-4xl md:text-7xl transition-all'
                  href={"/projects"}
                >
                  Projects
                </Link>
              </li>
              <li className='pt-5 md:pt-0'>
                <Link
                  onClick={toggleMenu}
                  className='text-inherit font-heading !leading-normal  hover:text-black text-4xl md:text-7xl transition-all'
                  href={"/about-us"}
                >
                  About
                </Link>
              </li>
              <li className='pt-5 md:pt-0'>
                <Link
                  onClick={toggleMenu}
                  className='text-inherit font-heading !leading-normal hover:text-black text-4xl md:text-7xl transition-all'
                  href={"/news"}
                >
                  News
                </Link>
              </li>
              <li className='pt-5 md:pt-0'>
                <Link
                  onClick={toggleMenu}
                  className='text-inherit font-heading !leading-normal hover:text-black text-4xl md:text-7xl transition-all'
                  href={"/blog-posts"}
                >
                  Ideas
                </Link>
              </li>
              <li className='pt-5 md:pt-0'>
                <Link
                  onClick={toggleMenu}
                  className='text-inherit font-heading !leading-normal hover:text-black text-4xl md:text-7xl transition-all'
                  href={"/contact-us"}
                >
                  Contact
                </Link>
              </li>
            </ul>
            <div className='flex flex-col md:flex-row justify-between gap-y-6 items-start md:items-end md:pb-16'>
              <p className='text-lg md:text-xl'>
                CF Architects © 2025. All Rights Reserved.
              </p>
              <div className='flex flex-col gap-2 md:gap-5 items-start md:items-end'>
                <div className='flex gap-4 items-center justify-end'>
                  <FontAwesomeIcon icon={faInstagram} size='xl' />
                  <FontAwesomeIcon icon={faFacebook} size='xl' />
                  <FontAwesomeIcon icon={faLinkedin} size='xl' />
                </div>
                <div className='flex flex-col gap-y-2 md:flex-row md:gap-x-10 '>
                  <p className='text-lg md:text-xl underline font-medium'>
                    Privacy Policy
                  </p>
                  <p className='text-lg md:text-xl underline font-medium'>
                    Acknowledgements
                  </p>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
