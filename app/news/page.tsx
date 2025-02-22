import React from "react";
import NewsDisplay from "./NewsDisplay";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CF Architects | News and News Articles",
  description: "CF Architect's various news articles and news mention.",
  openGraph: {
    title: "CF Architects | News and News Articles",
    description: "CF Architect's various news articles and news mention.",
  },
};

export default function Page() {
  return (
    <section className='mt-40 mb-12 md:mt-48 md:mb-24 bg-white'>
      <div className='px-6 md:px-16'>
        <h1 className='text-5xl md:text-7xl text-black font-heading mb-16'>
          News & Articles
        </h1>
        <NewsDisplay />
      </div>
    </section>
  );
}
