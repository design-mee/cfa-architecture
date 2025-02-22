import React from "react";
import Heading from "./Heading";
import BlogDisplay from "./BlogDisplay";
import { getSortedPostsData } from "./lib/posts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CF Architects | Blog Posts and Industry Insights",
  description:
    "View our collection of ideas, industry insights and information.",
  openGraph: {
    title: "CF Architects | Blog Posts and Industry Insights",
    description:
      "View our collection of ideas, industry insights and information.",
  },
};

export default async function Home() {
  // Fetch data in a server component
  const allPostsData = getSortedPostsData();

  return (
    <>
      <Heading />
      <BlogDisplay allPostsData={allPostsData} />
    </>
  );
}
