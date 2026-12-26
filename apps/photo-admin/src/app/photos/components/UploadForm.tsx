"use client";

import { Button, FileInput, Paper, TextInput } from "@mantine/core";
import { useActionState, useEffect } from "react";
import {
  createPhoto,
  updatePhoto,
  ActionState,
} from "../../actions/photoActions";
import { Photo } from "@portfolio/types";
import { useRouter } from "next/navigation";

const initialState: ActionState = {
  success: false,
  status: 200,
  message: "",
  data: null,
};

export interface UploadFormProps {
  photo?: Photo;
}

export default function UploadForm({ photo }: UploadFormProps) {
  const router = useRouter();

  const [createPhotoState, createPhotoAction, isCreatePhotoLoading] =
    useActionState(createPhoto, initialState);
  const [updatePhotoState, updatePhotoAction, isUpdatePhotoLoading] =
    useActionState(updatePhoto, initialState);

  const isUpdate = !!photo;

  const action = isUpdate ? updatePhotoAction : createPhotoAction;
  const state = isUpdate ? updatePhotoState : createPhotoState;
  const loading = isUpdate ? isUpdatePhotoLoading : isCreatePhotoLoading;

  useEffect(() => {
    if (state.success && state.data) {
      router.push(`/photos/${state.data.id}`);
    }
  }, [state.success, state.data, router]);

  return (
    <form action={action} className="flex w-full flex-col gap-3">
      <h1 className="p-6 text-3xl">
        {isUpdate ? "Update Photo" : "Create Photo"}
      </h1>
      <Paper withBorder p="xl" className="flex w-[90%] flex-col gap-6 self-center">
        <TextInput
          name="title"
          label="Title"
          error={state.errors?.title?.[0]}
          defaultValue={photo ? photo.title : ""}
          disabled={loading}
        />
        <FileInput
          name="file"
          label="File"
          accept="image/*"
          error={state.errors?.file?.[0]}
          disabled={loading}
        />
        {photo ? <input type="hidden" name="id" value={photo.id} /> : null}
        <Button type="submit" loading={loading} className="self-end">
          {loading ? "Uploading..." : "Submit"}
        </Button>

        {state.message && (
          <p className={state.success ? "text-green-600" : "text-red-600"}>
            {state.message}
          </p>
        )}
      </Paper>
    </form>
  );
}
