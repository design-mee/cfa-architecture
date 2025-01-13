import { getAllPostIds, getPostData } from "../lib/posts";
import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetaData({ params }: Props) {
  const id = (await params).id;
  const postMeta = id;
  console.log(postMeta);

  return {
    title: postMeta.title,
    description: postMeta.description,
  };
}

export default async function Post({ params }: Props) {
  const postData = getPostData((await params).id);
  return (
    <div className='my-48'>
      {postData.title}
      <br />
      {postData.id}
      <br />
      {postData.date}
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
