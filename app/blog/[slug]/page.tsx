import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuthorInfo from "@/components/AuthorInfo";
import BlogCard from "@/components/BlogCard";
import TagList from "@/components/TagList";
import { getPostBySlug, getRelatedPosts } from "@/lib/queries";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      images: [{ url: post.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const relatedPosts = await getRelatedPosts(post.categoryId, post.id);

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
      >
        &larr; Back to Blog
      </Link>

      <header className="mt-6">
        <Link
          href={`/categories/${post.category.slug}`}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          {post.category.title}
        </Link>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-gray-600">{post.description}</p>
        <div className="mt-5 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <AuthorInfo author={post.author} date={post.createdAt} size="md" />
        </div>
        {post.tags && post.tags.length > 0 && (
          <TagList tags={post.tags} className="mt-4" prefix="#" size="md" />
        )}
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl shadow-md">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 896px) 100vw, 896px"
        />
      </div>

      <div
        className="prose prose-indigo mt-10 max-w-none prose-headings:text-gray-900 prose-p:text-gray-700"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-gray-200 pt-12">
          <h2 className="text-2xl font-bold text-gray-900">Related Posts</h2>
          <p className="mt-1 text-gray-600">More from {post.category.title}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard key={related.id} post={related} />
            ))}
          </div>
        </section>
      )}

      <footer className="mt-12 border-t border-gray-200 pt-6 text-sm text-gray-500">
        <span>{SITE_NAME}</span>
        <span className="mx-2">&middot;</span>
        <span>/{post.slug}</span>
      </footer>
    </article>
  );
}
