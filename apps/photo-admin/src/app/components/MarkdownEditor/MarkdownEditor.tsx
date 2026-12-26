"use client";

import { useState } from "react";
import { Markdown } from "@portfolio/ui/src/components/Markdown/Markdown";
import { Textarea } from "@mantine/core";
import { GetInputPropsReturnType } from "@mantine/form";

interface MarkdownEditorProps {
  label?: string | undefined;
  name?: string | undefined;
  required?: boolean | undefined;
  initialValue?: string;
  inputProps?: GetInputPropsReturnType;
}

export const MarkdownEditor = ({
  label,
  name,
  inputProps,
  initialValue,
  required = false,
}: MarkdownEditorProps) => {
  const defaultPreview =
    initialValue ??
    (typeof inputProps?.defaultValue === "string"
      ? inputProps.defaultValue
      : typeof inputProps?.value === "string"
        ? inputProps.value
        : "");
  const [markdown, setMarkdown] = useState<string>(defaultPreview);

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Textarea
            label={label}
            withAsterisk={required}
            key={name}
            autosize
            minRows={6}
            {...inputProps}
            onChange={(event) => {
              setMarkdown(event.currentTarget.value);
              inputProps?.onChange(event);
            }}
          />
        </div>
        <Markdown markdown={markdown} />
      </div>
    </div>
  );
};
