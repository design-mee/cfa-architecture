"use client";
import React from "react";
import { useState } from "react";
import BlogItem from "../blog-posts/BlogItem";
import { getAllPostIds } from "./lib/posts";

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

type Params = {
  allPostsData: [];
};

export default function BlogDisplay({ allPostsData }: Params) {
  const [list, setList] = useState(allPostsData);
  const [active, setActive] = useState("all");

  console.log(list);

  function onAll(e) {
    setList(allPostsData);
    setActive(e.target.innerText);
  }

  function onDesign(e) {
    console.log(list);
    setList(allPostsData);
    setList((cur) => cur.filter((item) => item.category === "design"));
    setActive(e.target.innerText);
  }
  function onSustainability(e) {
    setList(allPostsData);
    setList((cur) => cur.filter((item) => item.category === "sustainability"));
    setActive(e.target.innerText);
  }
  function onResearch(e) {
    setList(allPostsData);
    setList((cur) => cur.filter((item) => item.category === "research"));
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
              onClick={(e) => onSustainability(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "sustainability" ? "border-b border-b-black" : ""
              }`}
            >
              sustainability
            </li>
            <li
              onClick={(e) => onDesign(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "design" ? "border-b border-b-black" : ""
              }`}
            >
              design
            </li>
            <li
              onClick={(e) => onResearch(e)}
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
                  blogName={blog.title}
                  src={blog.src}
                  index={index}
                  link={blog.link}
                  date={blog.date}
                  category={blog.category}
                />
              ))}
            {list.length === 0 && (
              <h3 className='text-2xl md:text-3xl text-black !leading-snug max-w-4xl col-start-1 col-span-9'>
                We have no {active} blogs.
              </h3>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
