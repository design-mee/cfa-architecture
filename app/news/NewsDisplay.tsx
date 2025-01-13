"use client";
import React from "react";
import { useState } from "react";
import NewsItem from "./NewsItem";

// const states = {
//   0: "all",
//   1: "villas",
//   2: "residential",
//   3: "apartments",
//   4: "interior design",
// };

const news = [
  {
    title:
      "Outdoor Room Design Trends: Creating Inviting Extensions in the Indoors",
    src: "/images/hero-1.jpg",
    category: "article",
    link: "./project",
  },
  {
    title: "Featured Panel: Architectural Construction Summit",
    src: "/images/hero-1.jpg",
    category: "news",
    link: "./project",
  },
  {
    title:
      "Luxury Design meets Functional Kitchen – 11 Expert kitchen design tips for Modern Homes",
    src: "/images/hero-1.jpg",
    category: "article",
    link: "./project",
  },
];

export default function NewsDisplay() {
  const [list, setList] = useState(news);
  const [active, setActive] = useState("all");

  function onAll(e) {
    setList(news);
    setActive(e.target.innerText);
  }

  function onAwards(e) {
    setList(news.filter((item) => item.category === "awards"));
    setActive(e.target.innerText);
  }
  function onNews(e) {
    setList(news.filter((item) => item.category === "news"));
    setActive(e.target.innerText);
  }
  function onArticles(e) {
    setList(news.filter((item) => item.category === "article"));
    setActive(e.target.innerText);
  }

  return (
    <section className='my-24'>
      <div>
        <div className=''>
          <ul className='list-none flex flex-row gap-6 md:gap-10'>
            <li
              onClick={(e) => onAll(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "all" ? "border-b border-b-black" : ""
              }`}
            >
              all
            </li>
            <li
              onClick={(e) => onAwards(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "awards" ? "border-b border-b-black" : ""
              }`}
            >
              awards
            </li>
            <li
              onClick={(e) => onNews(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "news" ? "border-b border-b-black" : ""
              }`}
            >
              news
            </li>
            <li
              onClick={(e) => onArticles(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "articles" ? "border-b border-b-black" : ""
              }`}
            >
              articles
            </li>
          </ul>
        </div>
        <div className='mt-6 md:mt-12'>
          <div className='mb-24'>
            {list.length > 0 &&
              list.map((news, index) => (
                <NewsItem
                  key={index}
                  title={news.title}
                  src={news.src}
                  link={news.link}
                  category={news.category}
                />
              ))}
            {list.length === 0 && (
              <h3 className='text-2xl md:text-3xl text-black !leading-snug max-w-4xl col-start-2 col-span-9'>
                {active !== "all"
                  ? "We have no {active} for this section"
                  : "No news/articles to be shown"}
              </h3>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
