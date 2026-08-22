import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis } from "@/lib/storage"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { Trash2, History as HistoryIcon, Search, Sparkles } from "lucide-react"

export default function History() {
  const [analyses, setAnalyses] = useState<SavedAnalysis[]>([])
  const [search, setSearch] = useState("")

  const loadData = () => {
    setAnalyses(storage.getAnalyses().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.preventDefault() // prevent navigating to analysis
    if (confirm("Are you sure you want to delete this analysis?")) {
      storage.deleteAnalysis(id)
      loadData()
    }
  }

  const filteredAnalyses = analyses.filter(a => a.projectName.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1">Analysis History</h1>
          <p className="text-muted-foreground">Review your past UX analyses.</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full pl-9 pr-4 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {analyses.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed">
          <HistoryIcon className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
          <h3 className="text-xl font-semibold mb-2">No analyses found</h3>
          <p className="text-muted-foreground max-w-md mb-6">
            You don't have any saved analyses yet.
          </p>
          <Link to="/analyze" className={buttonVariants()}>Run First Analysis</Link>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredAnalyses.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No matching projects found.</p>
          ) : (
            filteredAnalyses.map(analysis => (
              <Link key={analysis.id} to={`/analysis/${analysis.id}`} className="block">
                <Card className="hover:bg-muted/50 transition-colors group">
                  <CardContent className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-6 flex-1">
                      <ScoreRing score={analysis.result.overallScore} size={60} strokeWidth={6} />
                      <div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors flex items-center gap-2">
                          {analysis.projectName}
                          {analysis.improvement && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/15 text-green-600 dark:text-green-400 text-[10px] font-semibold border border-green-500/20">
                              <Sparkles className="w-3 h-3" /> Improved
                            </span>
                          )}
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                          <span>{new Date(analysis.date).toLocaleString()}</span>
                          <span>{analysis.analysisType}</span>
                          <span>{analysis.device}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 self-end sm:self-center">
                      <span className={buttonVariants({ variant: "outline", size: "sm" })}>
                        View
                      </span>
                      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={(e) => handleDelete(analysis.id, e)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  )
}
