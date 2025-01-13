"use client";
import React from "react";
import { useState } from "react";
import ContactSlideOut from "./ContactSlideOut";

export default function ContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen((e: boolean) => !e)}
        className='text-lg md:text-2xl font-semibold hover:opacity-60 hover:translate-x-2 transition-all'
      >
        Make an Appointment with Us &rarr;
      </button>
      <ContactSlideOut open={open} onSetOpen={setOpen} />
    </>
  );
}
