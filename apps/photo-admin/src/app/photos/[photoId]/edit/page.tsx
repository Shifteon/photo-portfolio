import { getPhoto } from "@portfolio/api";
import UploadForm from "../../components/UploadForm";
import { PhotoSchema } from "@portfolio/types";

export default async function UploadPage({
  params,
}: {
  params: Promise<{ photoId: number }>;
}) {
  const { photoId } = await params;
  const photoRequest = await getPhoto(photoId);
  const photoJson = await photoRequest.json();
  const photo = PhotoSchema.parse(photoJson); // TODO: use safe parse?

  return (
    <div className="flex flex-col gap-4 justify-center items-center">
      <UploadForm photo={photo} />
    </div>
  );
}
