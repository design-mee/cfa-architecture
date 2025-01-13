import React from "react";
import { getSortedPostsData } from "./lib/posts";
import Heading from "../blog-posts/Heading";
import BlogDisplay from "./BlogDisplay";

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
