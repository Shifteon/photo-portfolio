import { Collection } from "@portfolio/types";
import { SimpleGrid } from "@mantine/core";
import { CollectionCard } from "./CollectionCard";

interface CollectionsGridProps {
  collections: Collection[];
}

export function CollectionsGrid({ collections }: CollectionsGridProps) {
  return (
    <SimpleGrid cols={{ base: 1, sm: 2, lg: 3, xl: 4 }} spacing="lg">
      {collections.map((collection) => (
        <CollectionCard key={collection.slug} collection={collection} />
      ))}
    </SimpleGrid>
  );
}
