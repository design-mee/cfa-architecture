"use client";
import React, { useState } from "react";
import BlogItem from "../blog-posts/BlogItem";

type BlogData = {
  id: string;
  date: string;
  title: string; // Allow `title` instead of `blogName`
  category: string;
  src: string;
  content: string; // Include `content` if used
};

type Params = {
  allPostsData: BlogData[];
};

export default function BlogDisplay({ allPostsData }: Params) {
  const [list, setList] = useState(allPostsData);
  const [active, setActive] = useState("all");

  function filterBlogs(e: React.MouseEvent<HTMLLIElement>, category: string) {
    setList(
      category === "all"
        ? allPostsData
        : allPostsData.filter((item) => item.category === category)
    );
    setActive(e.currentTarget.innerText);
  }

  return (
    <section className='my-24'>
      <div className='px-6 md:px-16'>
        <div>
          <ul className='list-none flex flex-row gap-6 overflow-x-scroll md:gap-10'>
            {["all", "sustainability", "design", "research"].map((category) => (
              <li
                key={category}
                onClick={(e) => filterBlogs(e, category)}
                className={`inline-block pb-1 px-1 cursor-pointer ${
                  active === category ? "border-b border-b-black" : ""
                }`}
              >
                {category}
              </li>
            ))}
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
                  date={blog.date}
                  category={blog.category}
                  id={blog.id}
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
