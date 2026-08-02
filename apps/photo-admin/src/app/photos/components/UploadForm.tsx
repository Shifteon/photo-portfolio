"use client";

import { Button, Form } from "@portfolio/ui";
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

// TODO: two different components for upload and insert? Might not be worth it at the moment at lease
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
    <Form action={action} className="flex w-full flex-col gap-3">
      <h1 className="p-6 text-3xl">
        {isUpdate ? "Update Photo" : "Create Photo"}
      </h1>
      <div className="flex w-[90%] flex-col gap-6 self-center rounded-lg bg-surface-container p-10">
        <Form.Field
          name="title"
          label="Title"
          type="text"
          error={state.errors?.title?.[0]}
          defaultValue={photo ? photo.title : ""}
          disabled={loading}
        />
        <Form.Field
          name="file"
          label="File"
          type="file"
          error={state.errors?.file?.[0]}
          disabled={loading}
        />
        {photo ? (
          <Form.Field type="hidden" name="id" value={photo.id}></Form.Field>
        ) : null}
        <Button
          type="submit"
          disabled={loading}
          loading={loading}
          className="self-end"
        >
          {loading ? "Uploading..." : "Submit"}
        </Button>

        {state.message && (
          <p style={{ color: state.success ? "green" : "var(--color-error)" }}>
            {state.message}
          </p>
        )}
      </div>
    </Form>
  );
}
