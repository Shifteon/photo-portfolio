import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import { cn } from "../../utils/cn";

interface MarkdownProps {
  markdown: string;
  className?: string;
}

export const Markdown = ({ markdown, className }: MarkdownProps) => {
  return (
    <div
      className={cn(
        [
          // Typography (Prose/Markdown layout)
          "prose max-w-none font-garamond dark:prose-invert prose-h1:mb-0 prose-p:mt-1",
          // Border & Corners
          "rounded-md border border-zinc-200 dark:border-zinc-800",
          // Background & Spacing
          "bg-zinc-50/50 p-4 dark:bg-zinc-900/50",
          // Layout & Sizing
          "min-h-[150px] overflow-y-auto",
        ],
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkBreaks]}>{markdown}</ReactMarkdown>
    </div>
  );
};
