import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { cn } from "../../utils/cn";

interface MarkdownProps {
  markdown: string;
  className?: string;
}

export const Markdown = ({ markdown, className }: MarkdownProps) => {
  const processedMarkdown = markdown.replace(/^[ \t]+/gm, (match) =>
    '\u00a0'.repeat(match.length)
  );

  return (
    <div
      className={cn(
        [
          // Typography (Prose/Markdown layout)
          "prose max-w-none font-garamond text-neutral-900 dark:text-neutral-100 dark:prose-invert prose-h1:mb-0 prose-h2:mb-0 prose-p:mt-1",
          // Background & Spacing
          "p-4",
          // Layout & Sizing
          "min-h-[150px] overflow-y-auto",
        ],
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkBreaks]}>{processedMarkdown}</ReactMarkdown>
    </div>
  );
};
