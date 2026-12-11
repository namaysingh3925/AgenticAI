import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";

// remark-gfm adds GitHub-flavored Markdown: tables, strikethrough, task lists and autolinks.
// rehype-raw lets the AI's inline HTML (e.g. <br> inside table cells) render, and
// rehype-sanitize then removes anything unsafe (scripts, event handlers, javascript: links)
// using GitHub's allow-list. Keep sanitize AFTER raw.
const remarkPlugins = [remarkGfm];
const rehypePlugins = [rehypeRaw, rehypeSanitize];

// Wide tables scroll sideways instead of overflowing the card on small screens.
const markdownComponents = {
  table: ({ node: _node, ...props }) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
};

export default function ReportView({ report, loading }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 min-h-[400px]">
      <h2 className="font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">
        Research Report
      </h2>
      {report ? (
        <article className="prose prose-slate max-w-none">
          <ReactMarkdown
            remarkPlugins={remarkPlugins}
            rehypePlugins={rehypePlugins}
            components={markdownComponents}
          >
            {report}
          </ReactMarkdown>
        </article>
      ) : (
        <p className="text-sm text-slate-400">
          {loading ? "Agents are generating your report..." : "Submit a topic to generate a report."}
        </p>
      )}
    </div>
  );
}
