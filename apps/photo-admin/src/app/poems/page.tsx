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
        <Button component={Link} href="/poems/create">
          Create Poem
        </Button>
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
                  <Anchor component={Link} href={`/poems/poem/${poem.slug}`}>
                    {poem.title}
                  </Anchor>
                </TableTd>
                <TableTd>
                  <Text c="dimmed" size="sm">
                    {poem.slug}
                  </Text>
                </TableTd>
                <TableTd>{poem.date}</TableTd>
                <TableTd>
                  <Group gap="xs">
                    <Button
                      component={Link}
                      href={`/poems/poem/${poem.slug}`}
                      variant="light"
                      size="xs"
                    >
                      View
                    </Button>
                    <Button
                      component={Link}
                      href={`/poems/poem/${poem.slug}/edit`}
                      variant="default"
                      size="xs"
                    >
                      Edit
                    </Button>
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
