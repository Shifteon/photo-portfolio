import { listPoems } from "@portfolio/api";
import {
  Anchor,
  Button,
  Group,
  Stack,
  Table,
  TableTbody,
  TableTd,
  TableTh,
  TableThead,
  TableTr,
  Text,
  Title,
} from "@mantine/core";
import Link from "next/link";

export default async function PoemsPage() {
  const poemsRequest = await listPoems();
  if (!poemsRequest.success) {
    return <Title order={2}>Failed to get poems!</Title>;
  }

  const poems = poemsRequest.poems;

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={1}>Poems</Title>
        <Link href="/poems/create">
          <Button>Create Poem</Button>
        </Link>
      </Group>

      {poems.length ? (
        <Table striped highlightOnHover>
          <TableThead>
            <TableTr>
              <TableTh>Title</TableTh>
              <TableTh>Slug</TableTh>
              <TableTh>Date</TableTh>
              <TableTh>Actions</TableTh>
            </TableTr>
          </TableThead>
          <TableTbody>
            {poems.map((poem) => (
              <TableTr key={poem.id}>
                <TableTd>
                  <Link href={`/poems/poem/${poem.slug}`}>
                    <Anchor component="span">{poem.title}</Anchor>
                  </Link>
                </TableTd>
                <TableTd>
                  <Text c="dimmed" size="sm">
                    {poem.slug}
                  </Text>
                </TableTd>
                <TableTd>{poem.date}</TableTd>
                <TableTd>
                  <Group gap="xs">
                    <Link href={`/poems/poem/${poem.slug}`}>
                      <Button variant="light" size="xs">
                        View
                      </Button>
                    </Link>
                    <Link href={`/poems/poem/${poem.slug}/edit`}>
                      <Button variant="default" size="xs">
                        Edit
                      </Button>
                    </Link>
                  </Group>
                </TableTd>
              </TableTr>
            ))}
          </TableTbody>
        </Table>
      ) : (
        <Text c="dimmed" size="lg" ta="center" mt="xl">
          No poems yet!
        </Text>
      )}
    </Stack>
  );
}
