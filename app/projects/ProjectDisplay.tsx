"use client";
import React from "react";
import { useState } from "react";
import ProjectItem from "./ProjectItem";

// const states = {
//   0: "all",
//   1: "villas",
//   2: "residential",
//   3: "apartments",
//   4: "interior design",
// };

const projects = [
  {
    projectName: "Beach House",
    src: "/images/hero-2.avif",
    category: "villas",
    link: "./project",
    projectDesc: "A spectactle by the sand",
  },
  {
    projectName: "Residential Villa",
    src: "/images/cta-img.png",
    category: "villas",
    link: "./project",
    projectDesc: "A sanctuary for the soul",
  },
  {
    projectName: "Beach House",
    src: "/images/hero-1.jpg",
    category: "residential",
    link: "./project",
    projectDesc: "A spectactle by the sand",
  },
];

export default function ProjectDisplay() {
  const [list, setList] = useState(projects);
  const [active, setActive] = useState("all");

  console.log(list);

  function onAll(e) {
    setList(projects);
    setActive(e.target.innerText);
  }

  function onVillas(e) {
    setList(projects.filter((item) => item.category === "villas"));
    setActive(e.target.innerText);
  }
  function onResidential(e) {
    setList(projects.filter((item) => item.category === "residential"));
    setActive(e.target.innerText);
  }
  function onApartments(e) {
    setList(projects.filter((item) => item.category === "apartments"));
    setActive(e.target.innerText);
  }

  return (
    <section className='my-24'>
      <div>
        <div className='px-6 md:px-16'>
          <ul className='list-none flex flex-row gap-6 overflow-x-scroll  md:gap-10'>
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
                active === "villas" ? "border-b border-b-black" : ""
              }`}
            >
              villas
            </li>
            <li
              onClick={(e) => onResidential(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "residential" ? "border-b border-b-black" : ""
              }`}
            >
              residential
            </li>
            <li
              onClick={(e) => onApartments(e)}
              className={`inline-block pb-1 px-1 cursor-pointer ${
                active === "apartments" ? "border-b border-b-black" : ""
              }`}
            >
              apartments
            </li>
            <li
              onClick={(e) => onApartments(e)}
              className={`inline-block pb-1 px-1 cursor-pointer whitespace-nowrap ${
                active === "interior design" ? "border-b border-b-black" : ""
              }`}
            >
              interior design
            </li>
          </ul>
        </div>
        <div className='mt-6 md:mt-12'>
          <div className='grid gap-y-12 md:gap-y-32 grid-12 mb-100'>
            {list.length > 0 &&
              list.map((project, index) => (
                <ProjectItem
                  key={index}
                  projectName={project.projectName}
                  src={project.src}
                  index={index}
                  link={project.link}
                  projectDesc={project.projectDesc}
                />
              ))}
            {list.length === 0 && (
              <h3 className='text-2xl md:text-3xl text-black !leading-snug max-w-4xl col-start-2 col-span-9'>
                We have no {active}.
              </h3>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
