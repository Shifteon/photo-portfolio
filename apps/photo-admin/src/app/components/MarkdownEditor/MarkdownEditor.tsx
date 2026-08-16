"use client";

import { useState } from "react";
import { Markdown } from "@portfolio/ui/src/components/Markdown/Markdown";
import { Textarea } from "@mantine/core";
import { GetInputPropsReturnType } from "@mantine/form";

interface MarkdownEditorProps {
  label?: string | undefined;
  name?: string | undefined;
  required?: boolean | undefined;
  inputProps?: GetInputPropsReturnType;
}

export const MarkdownEditor = ({
  label,
  name,
  inputProps,
  required = false,
}: MarkdownEditorProps) => {
  const [markdown, setMarkdown] = useState<string>("");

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
