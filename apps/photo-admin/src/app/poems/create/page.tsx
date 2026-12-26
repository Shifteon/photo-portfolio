import { getAllPhotos } from "@portfolio/api";
import { Photo } from "@portfolio/types";
import { Stack, Title } from "@mantine/core";
import PoemForm from "../_components/PoemForm";

export default async function CreatePoemPage() {
  const photosRequest = await getAllPhotos();
  if (!photosRequest.ok) {
    return <Title order={2}>Failed to fetch photos</Title>;
  }
  const photos: Photo[] = await photosRequest.json();

  return (
    <Stack>
      <Title order={1}>Create Poem</Title>
      <PoemForm photos={photos} />
    </Stack>
  );
}
