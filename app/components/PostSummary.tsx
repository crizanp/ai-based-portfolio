'use client';

type PostSummaryProps = {
  title: string;
  summary: string;
};

export default function PostSummary({ title, summary }: PostSummaryProps) {
  return (
    <button
      type="button"
      className="ai-summary-btn"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent('sita:ask', {
            detail: {
              prompt: `Summarize this post in a simple way: "${title}". Key points: ${summary}`,
            },
          })
        )
      }
    >
      Summarize with AI ↗
    </button>
  );
}
