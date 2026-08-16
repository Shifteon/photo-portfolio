import { getPoemBySlug } from "@portfolio/api";
import { Markdown } from "@portfolio/ui";

interface PoemPageProps {
  params: Promise<{slug: string}>
}

export default async function PoemPage({ params }: PoemPageProps) {
  const { slug } = await params;

  const poemRequest = await getPoemBySlug(slug);
  if (!poemRequest.success) {
    return <h2>Failed to get poem!</h2>;
  }
  const poem = poemRequest.poem;

  return (
    <div>
      <h1 className="text-3xl">{poem.title}</h1>
      <div>
        <p>Date: {poem.date.toString()}</p>
        <p>Slug: {poem.slug}</p>
        <p>Modified at: {poem.modifiedAt.toString()}</p>
      </div>
      <Markdown markdown={poem.content} />
    </div>
  );
}