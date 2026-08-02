"use client";

import { createPoemAction } from "@/app/actions/poemActions";
import { CollectionPhotoSelector } from "@/app/collections/_components/CollectionPhotoSelector";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreatePoemSchema, Photo } from "@portfolio/types";
import { Button, Form, MarkdownEditor } from "@portfolio/ui";
import { useActionState, useState } from "react";
import { useForm } from "react-hook-form";

interface CreatePoemFormProps {
  photos: Photo[];
}

export default function CreatePoemForm({ photos }: CreatePoemFormProps) {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>([]);
  const [state, formAction, isPending] = useActionState(createPoemAction, {
    success: false,
    status: 200,
    data: null,
  });
  const {control, handleSubmit} = useForm({
    resolver: zodResolver(CreatePoemSchema)
  });

  const onSubmit = () => {
    // handleSubmit()
  };

  return (
    <Form className="mt-4 flex w-full flex-col gap-4" action={formAction}>
      <div className="flex w-[40%] min-w-[200px] flex-col gap-4">
        <Form.Field
          type="text"
          name="title"
          label="Title"
          disabled={isPending}
          required
        />
        <Form.Field
          type="text"
          name="slug"
          label="Slug"
          disabled={isPending}
          required
        />
        <Form.Field
          type="date"
          name="date"
          label="Date"
          disabled={isPending}
          required
        />
        <CollectionPhotoSelector
          photos={photos}
          label="Photo"
          limit={1}
          selectedIds={selectedPhotoIds}
          onSelectionChange={(ids: number[]) => setSelectedPhotoIds(ids)}
        />
        {selectedPhotoIds.length && (
          <Form.Field
            type="hidden"
            name="photoId"
            value={selectedPhotoIds[0]}
          />
        )}
      </div>
      <MarkdownEditor label="Poem" name="content" required />
      <Button type="submit" className="self-end">
        {isPending ? "Creating" : "Create"}
      </Button>
    </Form>
  );
}
