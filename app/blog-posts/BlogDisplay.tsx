"use client";
import React from "react";
import { useState } from "react";
import BlogItem from "./BlogItem";

// const states = {
//   0: "all",
//   1: "villas",
//   2: "residential",
//   3: "apartments",
//   4: "interior design",
// };

const blogs = [
  {
    blogName:
      "SOURCING RARE MATERIALS: BRINGING THIS SPACE TO LIFE WITH MAHOGANY FURNITURE.",
    src: "/images/hero-2.avif",
    category: "design",
    link: "./project",
    date: "23 November 2024",
  },
  {
    blogName: "Beach House",
    src: "/images/hero-3.avif",
    category: "design",
    link: "./project",
    date: "23 November 2024",
  },
  {
    blogName: "Beach House",
    src: "/images/project-1.png",
    category: "design",
    link: "./project",
    date: "23 November 2024",
  },
];

export default function BlogDisplay() {
  const [list, setList] = useState(blogs);
  const [active, setActive] = useState("all");

  console.log(list);

  function onAll(e) {
    setList(blogs);
    setActive(e.target.innerText);
  }

  function onVillas(e) {
    setList(blogs.filter((item) => item.category === "villas"));
    setActive(e.target.innerText);
  }
  function onResidential(e) {
    setList(blogs.filter((item) => item.category === "residential"));
    setActive(e.target.innerText);
  }
  function onApartments(e) {
    setList(blogs.filter((item) => item.category === "apartments"));
    setActive(e.target.innerText);
  }

  return (
    <section className='my-24'>
      <div className='px-6 md:px-16'>
        <div>
          <ul className='list-none flex flex-row gap-6 overflow-x-scroll md:gap-10'>
            <li
              onClick={(e) => onAll(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "all" ? "border-b border-b-black" : ""
              }`}
            >
              all
            </li>
            <li
              onClick={(e) => onVillas(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "sustainability" ? "border-b border-b-black" : ""
              }`}
            >
              sustainability
            </li>
            <li
              onClick={(e) => onResidential(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "design" ? "border-b border-b-black" : ""
              }`}
            >
              design
            </li>
            <li
              onClick={(e) => onApartments(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "research" ? "border-b border-b-black" : ""
              }`}
            >
              research
            </li>
            <li
              onClick={(e) => onApartments(e)}
              className={`inline-block pb-1 px-1 cursor-pointer whitespace-nowrap ${
                active === "methodology" ? "border-b border-b-black" : ""
              }`}
            >
              methodology
            </li>
          </ul>
        </div>
        <div className='mt-6 md:mt-12'>
          <div className='grid grid-cols-1 gap-x-10 gap-y-12 md:gap-y-24 md:grid-cols-2 mb-24'>
            {list.length > 0 &&
              list.map((blog, index) => (
                <BlogItem
                  key={index}
                  blogName={blog.blogName}
                  src={blog.src}
                  index={index}
                  link={blog.link}
                  date={blog.date}
                  category={blog.category}
                />
              ))}
            {list.length === 0 && (
              <h3 className='text-2xl md:text-3xl text-black !leading-snug max-w-4xl col-start-2 col-span-9'>
                We have no {active} blogs.
              </h3>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
