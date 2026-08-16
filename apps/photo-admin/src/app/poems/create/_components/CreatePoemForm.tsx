"use client";

import { CollectionPhotoSelector } from "@/app/collections/_components/CollectionPhotoSelector";
import { CreatePoemSchema, Photo } from "@portfolio/types";
import { useState } from "react";
import { schemaResolver, useForm } from "@mantine/form";
import { Alert, Button, Group, Stack, TextInput } from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { MarkdownEditor } from "@/app/components/MarkdownEditor/MarkdownEditor";
import { useRouter } from "next/navigation";
import { createPoemAction } from "@/app/actions/poemActions";

interface CreatePoemFormProps {
  photos: Photo[];
}

export default function CreatePoemForm({ photos }: CreatePoemFormProps) {
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      title: "",
      slug: "",
      content: "",
      date: "",
    },
    validate: schemaResolver(CreatePoemSchema, { sync: true }),
  });

  const onPhotoSelect = (photoIds: number[]) => {
    setSelectedPhotoIds(photoIds);
    if (photoIds.length) {
      form.setFieldValue('photoId', photoIds[0]);
    }
  };

  const onSubmit = async (values: any) => {
    setSubmitError(null);

    if (Object.keys(form.errors).length) {
      setSubmitError("Please fix any errors");
      return;
    }

    const createPoemRequestParseResult = CreatePoemSchema.safeParse(values);
    if (!createPoemRequestParseResult.success) {
      setSubmitError(createPoemRequestParseResult.error.message);
      return;
    }
    const poemInsertResult = await createPoemAction(
      createPoemRequestParseResult.data,
    );
    if (!poemInsertResult.success) {
      setSubmitError("Error submitting!");
      return;
    }
    router.push(`/poems/poem/${poemInsertResult.poem.slug}`);
  };

  return (
    <form onSubmit={form.onSubmit((values) => onSubmit(values))}>
      <Stack mt="sm">
        <TextInput
          withAsterisk
          label="Title"
          key={form.key("title")}
          {...form.getInputProps("title")}
        />
        <TextInput
          withAsterisk
          label="Slug"
          key={form.key("slug")}
          {...form.getInputProps("slug")}
        />
        <DateInput
          withAsterisk
          label="Date"
          key={form.key("date")}
          {...form.getInputProps("date")}
        />
        <CollectionPhotoSelector
          photos={photos}
          label="Photo"
          limit={1}
          selectedIds={selectedPhotoIds}
          onSelectionChange={onPhotoSelect}
        />
        <input
          type="hidden"
          name="photoId"
          key={form.key("photoId")}
          {...form.getInputProps("photoId")}
        />
        <MarkdownEditor
          label="Poem"
          name="content"
          required
          inputProps={form.getInputProps("content")}
        />
        {submitError && 
          <Alert variant="light" color="red" title="Failed to submit">
            {submitError}
          </Alert>
        }
        <Group justify="flex-end">
          <Button type="submit" loading={form.submitting} disabled={form.submitting}>Submit</Button>
        </Group>
      </Stack>
    </form>
  );
}
