'use client';

type PostSummaryProps = {
  title: string;
  content: string;
  contentKind?: 'note' | 'post';
};

export default function PostSummary({
  title,
  content,
  contentKind = 'post',
}: PostSummaryProps) {
  return (
    <button
      type="button"
      className="ai-summary-btn"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent('sumi:ask', {
            detail: {
              prompt: `Summarize this ${contentKind} in a simple way: "${title}". Full content: ${content}`,
            },
          })
        )
      }
    >
      Summarize this {contentKind} with AI ↗
    </button>
  );
}
