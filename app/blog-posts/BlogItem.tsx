import Image from "next/image";
import Link from "next/link";
import React from "react";

type Params = {
  blogName: string;
  id: string;
  src: string;
  category: string;
  index: number;
  date: string;
};

export default function BlogItem({
  blogName,
  src,
  id,
  category,
  index,
  date,
}: Params) {
  const isEven = index % 2;

  console.log(id);

  return (
    <div className={isEven ? "md:mt-10" : ""}>
      <Link href={`/${id}`}>
        <Image
          width={900}
          height={300}
          src={src}
          alt={`Image of ${blogName}`}
          className='w-full h-auto aspect-landscape'
        />
        <h3
          className={`text-sm font-semibold mt-3 pointer-events-none transition-all md:text-base`}
        >
          {blogName}
        </h3>
        <div className='w-full flex items-center gap-36 mt-4'>
          <p className='text-xs md:text-sm uppercase'>{category}</p>
          <p className='text-xs md:text-sm'>{date}</p>
        </div>
      </Link>
    </div>
  );
}
