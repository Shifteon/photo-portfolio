import { getCollections } from "@portfolio/api";
import { Collection } from "@portfolio/types";
import { Button } from "@mantine/core";
import Link from "next/link";
import { CollectionsGrid } from "../components/CollectionsGrid";

export default async function CollectionsPage() {
  const collectionsData = await getCollections();
  const collections: Collection[] = await collectionsData.json();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Collections</h1>
        <Link href="/collections/create">
          <Button>Create Collection</Button>
        </Link>
      </div>
      <CollectionsGrid collections={collections} />
    </div>
  );
}
