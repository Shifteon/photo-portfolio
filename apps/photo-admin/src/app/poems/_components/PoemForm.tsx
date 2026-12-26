"use client";

import { CollectionPhotoSelector } from "@/app/collections/_components/CollectionPhotoSelector";
import { CreatePoemSchema, Photo, Poem } from "@portfolio/types";
import { useRef, useState } from "react";
import { schemaResolver, useForm } from "@mantine/form";
import { Alert, Button, Group, Stack, TextInput } from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { MarkdownEditor } from "@/app/components/MarkdownEditor/MarkdownEditor";
import { useRouter } from "next/navigation";
import {
  createPoemAction,
  updatePoemAction,
} from "@/app/actions/poemActions";
import { slugify } from "@/app/utils/slugify";

interface PoemFormProps {
  photos: Photo[];
  poem?: Poem;
}

export default function PoemForm({ photos, poem }: PoemFormProps) {
  const isEditing = Boolean(poem);
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>(
    poem?.photoId ? [poem.photoId] : [],
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const slugTouchedRef = useRef(isEditing);
  const router = useRouter();

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      title: poem?.title ?? "",
      slug: poem?.slug ?? "",
      content: poem?.content ?? "",
      date: poem?.date ?? "",
      photoId: poem?.photoId ?? null,
    },
    validate: schemaResolver(CreatePoemSchema, { sync: true }),
  });

  const onPhotoSelect = (photoIds: number[]) => {
    setSelectedPhotoIds(photoIds);
    form.setFieldValue("photoId", photoIds.length ? photoIds[0] : null);
  };

  const titleInputProps = form.getInputProps("title");
  const slugInputProps = form.getInputProps("slug");

  const onSubmit = async (values: typeof form.values) => {
    setSubmitError(null);
    setSubmitting(true);

    const parsed = CreatePoemSchema.safeParse(values);
    if (!parsed.success) {
      setSubmitError(parsed.error.message);
      setSubmitting(false);
      return;
    }

    const result = poem
      ? await updatePoemAction(poem.id, parsed.data, poem.slug)
      : await createPoemAction(parsed.data);

    if (!result.success) {
      setSubmitError(result.error ?? "Error submitting!");
      setSubmitting(false);
      return;
    }

    router.push(`/poems/poem/${result.poem.slug}`);
  };

  return (
    <form onSubmit={form.onSubmit(onSubmit)}>
      <Stack mt="sm">
        <TextInput
          withAsterisk
          label="Title"
          key={form.key("title")}
          {...titleInputProps}
          onChange={(event) => {
            titleInputProps.onChange(event);
            if (!slugTouchedRef.current) {
              form.setFieldValue("slug", slugify(event.currentTarget.value));
            }
          }}
        />
        <TextInput
          withAsterisk
          label="Slug"
          key={form.key("slug")}
          {...slugInputProps}
          onChange={(event) => {
            slugTouchedRef.current = true;
            slugInputProps.onChange(event);
          }}
        />
        <DateInput
          withAsterisk
          label="Date"
          valueFormat="YYYY-MM-DD"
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
          initialValue={poem?.content ?? ""}
          inputProps={form.getInputProps("content")}
        />
        {submitError && (
          <Alert variant="light" color="red" title="Failed to submit">
            {submitError}
          </Alert>
        )}
        <Group justify="flex-end">
          <Button
            variant="default"
            onClick={() =>
              router.push(poem ? `/poems/poem/${poem.slug}` : "/poems")
            }
          >
            Cancel
          </Button>
          <Button type="submit" loading={submitting} disabled={submitting}>
            {isEditing ? "Save Changes" : "Create Poem"}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
