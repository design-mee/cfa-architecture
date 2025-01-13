import React from "react";
import { getAllPostIds, getPostData } from "./lib/posts";

export default function Post({ postData }) {
  console.log(postData);
  return (
    <div>
      <div>{postData.title}</div>
      <div>{postData.id}</div>
      <div>{postData.date}</div>
    </div>
  );
}

export async function getStaticPaths() {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = getPostData(params.id);
  return {
    props: {
      postData,
    },
  };
}
