"use client";

import { useState } from "react";
import { Form } from "../Form";
import { Markdown } from "../Markdown/Markdown";

interface MarkdownEditorProps {
  label?: string | undefined;
  name?: string | undefined;
  required?: boolean | undefined;
}

export const MarkdownEditor = ({ label, name, required = false }: MarkdownEditorProps) => {
  const [markdown, setMarkdown] = useState<string>("");

  return (
    <div>
      <p>{label}</p>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Form.Field
            type="textArea"
            name={name ? name : 'markdown-content'}
            onValueChange={(value, _eventDetails) => {
              console.log("Markdown: ", value);
              setMarkdown(value);
            }}
            required={required}
          />
        </div>
        <Markdown markdown={markdown} />
      </div>
    </div>
  );
};
