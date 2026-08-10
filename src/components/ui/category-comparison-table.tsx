import type { AnalysisResult } from "@/lib/storage"

interface CategoryComparisonTableProps {
  beforeAnalysis: AnalysisResult
  afterAnalysis: AnalysisResult
}

export function CategoryComparisonTable({ beforeAnalysis, afterAnalysis }: CategoryComparisonTableProps) {
  const categories = [
    { key: "accessibility", label: "Accessibility" },
    { key: "codeQuality", label: "Code Quality" },
    { key: "responsiveDesign", label: "Responsive Design" },
    { key: "visualHierarchy", label: "Visual Hierarchy" },
    { key: "interactionDesign", label: "UX / Interaction" },
    { key: "contentClarity", label: "Content Clarity" }
  ]
  
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="py-3 px-4 font-semibold text-muted-foreground">Category</th>
            <th className="py-3 px-4 font-semibold text-muted-foreground text-center">Before</th>
            <th className="py-3 px-4 font-semibold text-muted-foreground text-center">After</th>
            <th className="py-3 px-4 font-semibold text-muted-foreground text-right">Change</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(({ key, label }) => {
            // Safety fallback since schema mapping might differ slightly
            const bScore = (beforeAnalysis.categoryScores as any)[key] || beforeAnalysis.overallScore
            const aScore = (afterAnalysis.categoryScores as any)[key] || afterAnalysis.overallScore
            const diff = aScore - bScore
            
            return (
              <tr key={key} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 font-medium">{label}</td>
                <td className="py-3 px-4 text-center">{bScore}</td>
                <td className="py-3 px-4 text-center font-bold text-primary">{aScore}</td>
                <td className="py-3 px-4 text-right">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${diff > 0 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : diff < 0 ? 'bg-red-100 text-red-700' : 'bg-muted text-muted-foreground'}`}>
                    {diff > 0 ? '+' : ''}{diff}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
