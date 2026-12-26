import {
  Button,
  DataList,
  DataListItem,
  DataListItemLabel,
  DataListItemValue,
  Group,
  Stack,
  Title,
} from "@mantine/core";
import { getPoemBySlug, getPhoto } from "@portfolio/api";
import { PhotoSchema } from "@portfolio/types";
import { Markdown } from "@portfolio/ui";
import Image from "next/image";
import Link from "next/link";
import DeletePoemButton from "./_components/deletePoemButton";

interface PoemPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PoemPage({ params }: PoemPageProps) {
  const { slug } = await params;

  const poemRequest = await getPoemBySlug(slug);
  if (!poemRequest.success) {
    return <Title order={2}>Failed to get poem!</Title>;
  }
  const poem = poemRequest.poem;

  let linkedPhoto = null;
  if (poem.photoId) {
    const photoRes = await getPhoto(poem.photoId);
    if (photoRes.ok) {
      const parsed = PhotoSchema.safeParse(await photoRes.json());
      if (parsed.success) {
        linkedPhoto = parsed.data;
      }
    }
  }

  const formattedModifiedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(poem.modifiedAt));

  const poemData = [
    { label: "Date", value: poem.date },
    { label: "Slug", value: poem.slug },
    { label: "Modified at", value: formattedModifiedAt },
  ];

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={1}>{poem.title}</Title>
        <Group gap="xs">
          <Button
            component={Link}
            href={`/poems/poem/${poem.slug}/edit`}
            variant="default"
          >
            Edit
          </Button>
          <DeletePoemButton poem={poem} />
        </Group>
      </Group>
      <DataList orientation="vertical">
        {poemData.map((item) => (
          <DataListItem key={item.label}>
            <DataListItemLabel>{item.label}</DataListItemLabel>
            <DataListItemValue>{item.value}</DataListItemValue>
          </DataListItem>
        ))}
      </DataList>
      {linkedPhoto && (
        <Stack gap="xs">
          <Title order={4}>Photo</Title>
          <Image
            src={linkedPhoto.thumbnailPath}
            alt={linkedPhoto.title}
            width={300}
            height={Math.round(300 / linkedPhoto.aspectRatio)}
          />
        </Stack>
      )}
      <Title order={4}>Poem</Title>
      <Markdown markdown={poem.content} />
    </Stack>
  );
}
