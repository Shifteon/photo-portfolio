"use client";

import { Button, Form } from "@portfolio/ui";
import { useActionState } from "react";
import {
  createPhoto,
  updatePhoto,
  ActionState,
} from "../../actions/photoActions";
import { Photo } from "@portfolio/types";

const initialState: ActionState = {
  success: false,
  status: 200,
  message: "",
};

export interface UploadFormProps {
  photo?: Photo;
}

export default function UploadForm({ photo }: UploadFormProps) {
  const [createPhotoState, createPhotoAction, isCreatePhotoLoading] =
    useActionState(createPhoto, initialState);
  const [updatePhotoState, updatePhotoAction, isUpdatePhotoLoading] =
    useActionState(updatePhoto, initialState);

  const isUpdate = !!photo;

  const action = isUpdate ? updatePhotoAction : createPhotoAction;
  const state = isUpdate ? updatePhotoState : createPhotoState;
  const loading = isUpdate ? isUpdatePhotoLoading : isCreatePhotoLoading;

  return (
    <Form action={action}>
      <Form.Field
        name="title"
        label="Title"
        type="text"
        error={state.errors?.title?.[0]}
        defaultValue={photo ? photo.title : ""}
      />
      <Form.Field
        name="file"
        label="File"
        type="file"
        error={state.errors?.file?.[0]}
      />
      {photo ? <input type="hidden" name="id" value={photo.id}></input> : null}
      <Button type="submit" disabled={loading}>
        {loading ? "Uploading..." : "Submit"}
      </Button>
      {state.message && (
        <p style={{ color: state.success ? "green" : "var(--color-error)" }}>
          {state.message}
        </p>
      )}
    </Form>
  );
}
