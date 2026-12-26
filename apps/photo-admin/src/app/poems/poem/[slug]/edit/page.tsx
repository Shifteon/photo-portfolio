import { getAllPhotos, getPoemBySlug } from "@portfolio/api";
import { Photo } from "@portfolio/types";
import { Stack, Title } from "@mantine/core";
import PoemForm from "../../../_components/PoemForm";

interface EditPoemPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditPoemPage({ params }: EditPoemPageProps) {
  const { slug } = await params;

  const [poemRequest, photosRequest] = await Promise.all([
    getPoemBySlug(slug),
    getAllPhotos(),
  ]);

  if (!poemRequest.success) {
    return <Title order={2}>Failed to get poem!</Title>;
  }
  if (!photosRequest.ok) {
    return <Title order={2}>Failed to fetch photos!</Title>;
  }

  const photos: Photo[] = await photosRequest.json();

  return (
    <Stack>
      <Title order={1}>Edit Poem</Title>
      <PoemForm photos={photos} poem={poemRequest.poem} />
    </Stack>
  );
}
