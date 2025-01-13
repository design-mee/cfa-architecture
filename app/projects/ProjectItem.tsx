"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

type Params = {
  projectName: string;
  src: string;
  index: number;
  link: string;
  projectDesc: string;
};

const gridValues = [
  { 0: "col-start-1 col-end-12 md:col-start-2 md:col-end-7" },
  {
    1: "col-start-2 col-end-13 md:col-start-8 md:col-end-12 md:row-span-2 md:self-end",
  },
  { 2: "col-start-1 col-end-13 md:col-end-7" },
  { 3: "col-start-1 col-end-12 md:col-end-5 md:row-span-2" },
  { 4: "col-start-2 md:col-start-6 col-end-13 md:col-end-12" },
  { 5: "col-start-1 col-end-13 md:col-end-7" },
];

export default function ProjectItem({
  projectName,
  src,
  index,
  link,
  projectDesc,
}: Params) {
  return (
    <div className={gridValues[index][index]}>
      <Link href={link} className='relative block group/project'>
        <div
          className={`w-full h-full overflow-hidden ${
            index === 0 ? "aspect-landscape" : ""
          }`}
        >
          <Image
            src={src}
            width={500}
            height={1000}
            alt={`Image of ${projectName}`}
            className='w-full h-full object-cover pointer-events-none'
          />
        </div>
        <p
          className={`text-sm md:text-base mt-5 pl-5 md:pl-0 md:absolute pointer-events-none opacity-0 group-hover/project:opacity-100 transition-all ${
            index === 2 ? "md:pl-7" : ""
          }`}
        >
          <strong>{projectName}</strong> - {projectDesc}
        </p>
      </Link>
    </div>
  );
}
