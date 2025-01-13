import React from "react";
import Link from "next/link";
import Image from "next/image";

type Params = {
  title: string;
  src: string;
  link: string;
  category: string;
};

export default function NewsItem({ title, src, link, category }: Params) {
  return (
    <div className='group'>
      <Link
        href={link}
        className='flex gap-10 items-center py-10 border-b border-b-gray-300 hover:group-hover:opacity-100 group-hover:opacity-60 transition-all'
      >
        <Image
          src={src}
          alt={`Image of ${category} ${title}`}
          width={300}
          height={200}
          className='w-1/12'
        />
        <div>
          <h6 className='text-xs tracking-widest uppercase'>{category}</h6>
          <p className='text-xl font-medium'>{title}</p>
        </div>
      </Link>
    </div>
  );
}
