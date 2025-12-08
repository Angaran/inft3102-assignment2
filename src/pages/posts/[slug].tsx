import { GetStaticPaths, GetStaticProps } from "next";
import { getPosts, getPostBySlug } from "../../lib/contentful";
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';


export const getStaticPaths: GetStaticPaths = async () => {
    const { posts } = await getPosts({ limit: 1000 });
  
    const paths = posts
      .filter((post) => typeof post.slug === "string") 
      .map((post) => ({
        params: { slug: String(post.slug) }, 
      }));
  
    return {
      paths,
      fallback: "blocking",
    };
  };
  

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;

  const post = await getPostBySlug(slug);

  if (!post) {
    return { notFound: true };
  }

  return {
    props: {
      post: {
        title: post.fields.title,
        date: post.fields.date,
        content: post.fields.content,
        excerpt: post.fields.excerpt || "",
      },
    },
    revalidate: 60,
  };
};

export default function PostPage({ post }: any) {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-500 mb-6">{post.date}</p>
      <div>
  {documentToReactComponents(post.content)}
</div>
    </main>
  );
}
