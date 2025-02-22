import React from "react";
import Heading from "./Heading";
import ProjectDisplay from "./ProjectDisplay";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CF Architects | View Our Various Projects",
  description:
    "View the range of residential architecture projects that we have completed. See why we are one of the best residential architects in Johannesburg.",
  openGraph: {
    title: "CF Architects | View Our Various Projects",
    description:
      "View the range of residential architecture projects that we have completed. See why we are one of the best residential architects in Johannesburg.",
  },
};

export default function Page() {
  return (
    <>
      <Heading />
      <ProjectDisplay />
    </>
  );
}
