import Link from "next/link";
import { GetServerSidePropsContext } from "next";
import { getPosts } from "../lib/contentful";
import { useState } from "react";

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const pageParam = Array.isArray(context.query.page)
    ? context.query.page[0]
    : context.query.page;

  const searchParam = Array.isArray(context.query.search)
    ? context.query.search[0]
    : context.query.search;

  const tagParam = Array.isArray(context.query.tag)
    ? context.query.tag[0]
    : context.query.tag;

  const page = parseInt(pageParam || "1");
  const search = searchParam || "";
  const tag = tagParam || "";

  const limit = 5;
  const skip = (page - 1) * limit;

  const { posts, total } = await getPosts({
    limit,
    skip,
    search,
    tag,
  });

  const totalPages = Math.ceil(total / limit);

  return {
    props: {
      posts,
      page,
      totalPages,
      search,
      tag,
    },
  };
}

export default function Home({
  posts,
  page,
  totalPages,
  search,
  tag,
}: {
  posts: any[];
  page: number;
  totalPages: number;
  search: string;
  tag: string;
}) {


  const [fact, setFact] = useState("");

  const [quote, setQuote] = useState("");


  async function getFact() {
    try {
      const res = await fetch("/api/randomTech");
      const data = await res.json();
      setFact(data.fact);
    } catch (error) {
      console.error("Error fetching fact:", error);
    }
  }

  async function getQuote() {
    try {
      const res = await fetch("/api/randomQuote");
      const data = await res.json();
      setQuote(data.quote);
    } catch (error) {
      console.error("Error fetching quote:", error);
    }
  }
  

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">My Blog</h1>

      {/* Random Tech Fact */}
      <div className="mb-6 p-4 border rounded bg-gray-50">
        <button
          onClick={getFact}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Get Random Tech Fact
        </button>

        {fact && <p className="mt-4 text-lg">{fact}</p>}
      </div>

      {/* Search Filters */}
      <form method="GET" className="mb-8 flex gap-4">
        <input
          name="search"
          key={search}
          defaultValue={search}
          className="border px-3 py-2 rounded w-1/2"
        />

        <input
          name="tag"
          key={tag}
          defaultValue={tag}
          className="border px-3 py-2 rounded w-1/2"
        />

        <button className="px-4 py-2 bg-blue-500 text-white rounded">
          Apply
        </button>
      </form>

      {posts.length === 0 && <p>No posts found.</p>}

      {posts.map((post) => (
        <article key={post.id} className="mb-10 border-b pb-6">
          <h2 className="text-2xl font-semibold text-blue-600 hover:underline">
            <Link href={`/posts/${post.slug}`}>{post.title}</Link>
          </h2>
          <p className="text-sm text-gray-500">{post.date}</p>
          <p className="mt-2">{post.excerpt}</p>

          {post.tags && (
            <div className="mt-2 flex gap-2">
              {post.tags.map((t: string) => (
                <Link
                  href={`/?tag=${t}`}
                  key={t}
                  className="text-xs bg-gray-200 px-2 py-1 rounded"
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}
        </article>
      ))}

      <div className="flex justify-between mt-8">
        {page > 1 ? (
          <Link
            href={`/?page=${page - 1}&search=${search}&tag=${tag}`}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            ← Previous
          </Link>
        ) : (
          <span />
        )}

        {page < totalPages ? (
          <Link
            href={`/?page=${page + 1}&search=${search}&tag=${tag}`}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Next →
          </Link>
        ) : (
          <span />
        )}
      </div>

      <div className="mb-6 p-4 border rounded bg-gray-50">
  <button
    onClick={getQuote}
    className="px-4 py-2 bg-green-600 text-white rounded"
  >
    Get Random Quote
  </button>

  {quote && <p className="mt-4 text-lg italic">{quote}</p>}
</div>
    </main>
  );
}
