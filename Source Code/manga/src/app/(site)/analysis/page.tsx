import type { Metadata } from "next";
import { RecommendationAnalysis } from "@/components/recommendation-analysis";

export const metadata: Metadata = {
  title: "Recommendation Lab",
  robots: { index: false },
};

export default function RecommendationAnalysisPage() {
  return <RecommendationAnalysis />;
}
