import { AnalysisResult } from "@/lib/atsAnalyzer";
import ScoreRing from "./ScoreRing";
import KeywordBadge from "./KeywordBadge";
import AnalysisCard from "./AnalysisCard";
import { CheckCircle2, AlertTriangle, Lightbulb, Target } from "lucide-react";

interface AnalysisResultsProps {
  result: AnalysisResult;
}

const AnalysisResults = ({ result }: AnalysisResultsProps) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Score Section */}
      <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <ScoreRing score={result.score} />
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-foreground mb-2">ATS Compatibility Score</h2>
            <p className="text-muted-foreground max-w-md">
              {result.score >= 80
                ? "Your resume is well-optimized for ATS systems. Great job!"
                : result.score >= 60
                ? "Your resume has good ATS compatibility but can be improved."
                : result.score >= 40
                ? "Your resume needs optimization to pass ATS screening."
                : "Your resume may struggle with ATS systems. Focus on the suggestions below."}
            </p>
          </div>
        </div>
      </div>

      {/* Keyword Matches */}
      <AnalysisCard
        title="Keyword Analysis"
        icon={<Target className="w-5 h-5" />}
        delay={100}
      >
        <p className="mb-4 text-sm">
          Keywords found in your resume compared to the job description:
        </p>
        <div className="flex flex-wrap gap-2">
          {result.keywordMatches.map((kw, index) => (
            <KeywordBadge key={index} keyword={kw.keyword} found={kw.found} />
          ))}
        </div>
      </AnalysisCard>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Strengths */}
        <AnalysisCard
          title="Strengths"
          icon={<CheckCircle2 className="w-5 h-5" />}
          variant="success"
          delay={200}
        >
          <ul className="space-y-2">
            {result.strengths.map((strength, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                <span className="text-sm">{strength}</span>
              </li>
            ))}
          </ul>
        </AnalysisCard>

        {/* Gaps */}
        <AnalysisCard
          title="Areas to Improve"
          icon={<AlertTriangle className="w-5 h-5" />}
          variant="warning"
          delay={300}
        >
          <ul className="space-y-2">
            {result.gaps.map((gap, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-score-moderate mt-2 shrink-0" />
                <span className="text-sm">{gap}</span>
              </li>
            ))}
          </ul>
        </AnalysisCard>
      </div>

      {/* Suggestions */}
      <AnalysisCard
        title="Improvement Suggestions"
        icon={<Lightbulb className="w-5 h-5" />}
        delay={400}
      >
        <ul className="space-y-3">
          {result.suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">
                {index + 1}
              </span>
              <span className="text-sm">{suggestion}</span>
            </li>
          ))}
        </ul>
      </AnalysisCard>
    </div>
  );
};

export default AnalysisResults;
