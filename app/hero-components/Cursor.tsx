"use client";
import React from "react";
import useCustomCursor from "./customCursor";

export default function Cursor() {
  useCustomCursor();

  return (
    <div className='pointer-events-none '>
      <div className='cursor__ball--big fixed z-[1000] mix-blend-difference'>
        <svg height='50' width='50'>
          <circle cx='25' cy='25' r='22' className='fill-white'></circle>
        </svg>
      </div>
    </div>
  );
}
