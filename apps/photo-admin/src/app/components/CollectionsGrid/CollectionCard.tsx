import Image from "next/image";
import Link from "next/link";
import { Collection } from "@portfolio/types";
import { Button, Card, Group, Stack, Text } from "@mantine/core";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Card padding="sm" className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-100 dark:bg-neutral-800">
        {collection.coverPhoto ? (
          <Image
            src={collection.coverPhoto.thumbnailPath}
            alt={collection.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-500">
            No Cover Photo
          </div>
        )}
      </div>

      <Stack gap={4}>
        <Text size="lg" fw={500}>
          {collection.name}
        </Text>
      </Stack>

      <Group gap="xs" grow className="mt-auto">
        <Link href={`/collections/${collection.slug}`} className="flex-1">
          <Button variant="outline" fullWidth>
            Preview
          </Button>
        </Link>
        <Link href={`/collections/${collection.slug}/edit`} className="flex-1">
          <Button fullWidth>Edit</Button>
        </Link>
      </Group>
    </Card>
  );
}
