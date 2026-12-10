import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

// Shows the site's total visitors and page views (from Vercel Web Analytics,
// via the /api/visits serverless function). If the numbers can't be loaded –
// e.g. during local development, where /api doesn't run – it shows nothing.
export default function VisitCounter() {
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/visits")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (
          !cancelled &&
          data &&
          Number.isFinite(data.visitors) &&
          Number.isFinite(data.pageviews)
        ) {
          setCounts(data);
        }
      })
      .catch(() => {
        // Not available (local dev, network error...) – just stay hidden
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!counts) return null;

  return (
    <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFFFFF] dark:bg-[#26231F] border border-[#1D1B18]/12 dark:border-[#E5E3DD]/15 text-[#1D1B18]/70 dark:text-[#B8B2A8]">
      <Eye size={14} className="text-[#E05260]" />
      <span>
        <strong className="text-[#1D1B18] dark:text-[#F5F3EF]">{counts.visitors.toLocaleString()}</strong> visitors
      </span>
      <span aria-hidden="true">·</span>
      <span>
        <strong className="text-[#1D1B18] dark:text-[#F5F3EF]">{counts.pageviews.toLocaleString()}</strong> page views
      </span>
    </p>
  );
}
