import Head from "next/head";
import { getAllPostIds, getPostData } from "../lib/posts";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { title, description } = getPostData((await params).id);

  return {
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
    },
  };
}

export default async function Post({ params }: Props) {
  const { title, id, date } = getPostData((await params).id);
  return (
    <div className='my-48'>
      <Head>
        <title>{title}</title>
      </Head>
      {title}
      <br />
      {id}
      <br />
      {date}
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
