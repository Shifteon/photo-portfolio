import { listPoems } from "@portfolio/api";
import { Button } from "@portfolio/ui";
import Link from "next/link";

export default async function PoemsPage() {
  const poemsRequest = await listPoems();
  if (!poemsRequest.success) {
    return <h2>Falied to get poems!</h2>;
  }

  const poems = poemsRequest.poems;

  return (
    <div className="h-full w-full">
      <div className="flex justify-end">
        <Button href={`poems/create`}>Create Poem</Button>
      </div>
      <div className="flex w-full flex-col">
        {poems.length ? (
          <>
            {poems.map((poem) => {
              return <Link href={`poems/poem/${poem.slug}`} key={poem.slug}>{poem.title}</Link>;
            })}
          </>
        ) : (
          <h2 className="self-center justify-self-center text-4xl">
            No Poems Yet!
          </h2>
        )}
      </div>
    </div>
  );
}
