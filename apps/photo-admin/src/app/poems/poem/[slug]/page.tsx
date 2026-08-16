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
import { deletePoem, getPoemBySlug } from "@portfolio/api";
import { Markdown } from "@portfolio/ui";
import DeletePoemButton from "./_components/deletePoemButton";

interface PoemPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PoemPage({ params }: PoemPageProps) {
  const { slug } = await params;

  const poemRequest = await getPoemBySlug(slug);
  if (!poemRequest.success) {
    return <h2>Failed to get poem!</h2>;
  }
  const poem = poemRequest.poem;

  const poemData = [
    { label: "Date", value: poem.date.toString() },
    { label: "Slug", value: poem.slug },
    { label: "Modified at", value: poem.modifiedAt.toString() },
  ];

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={1}>{poem.title}</Title>
        <DeletePoemButton poem={poem} />
      </Group>
      <Stack>
        <DataList orientation="vertical">
          {poemData.map((item) => (
            <DataListItem key={item.label}>
              <DataListItemLabel>{item.label}</DataListItemLabel>
              <DataListItemValue>{item.value}</DataListItemValue>
            </DataListItem>
          ))}
        </DataList>
      </Stack>
      <Title order={4}>Poem</Title>
      <Markdown markdown={poem.content} />
    </Stack>
  );
}
