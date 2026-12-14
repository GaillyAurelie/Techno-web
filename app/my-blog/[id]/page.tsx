import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/blog";

export const instant = false;

type BlogPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { id } = await props.params;
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <article className="space-y-4">
      <h1 className="text-2xl text-purple-600">{post.title}</h1>
      <p className="whitespace-pre-wrap">{post.content}</p>

      <div className="flex gap-4">
        <Link href={`/my-blog/edit/${post.id}`} className="underline">
          Modifier
        </Link>
        <Link href="/my-blog" className="underline">
          Retour aux articles
        </Link>
      </div>
    </article>
  );
}
