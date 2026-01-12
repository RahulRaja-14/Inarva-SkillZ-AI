import { cn } from "@/lib/utils";

interface KeywordBadgeProps {
  keyword: string;
  found: boolean;
}

const KeywordBadge = ({ keyword, found }: KeywordBadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all",
        found
          ? "bg-accent/10 text-accent border border-accent/20"
          : "bg-destructive/10 text-destructive border border-destructive/20"
      )}
    >
      {found ? (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
      {keyword}
    </span>
  );
};

export default KeywordBadge;
