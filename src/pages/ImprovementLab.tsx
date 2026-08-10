import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { storage } from "@/lib/storage"
import type { SavedAnalysis, AnalysisResult, CodeImprovement } from "@/lib/storage"
import { analyzeInterface } from "@/lib/ai/client"
import { improveCode } from "@/lib/ai/client"
import type { CodeImprovementParsed } from "@/lib/ai/schemas"
import { buttonVariants, Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScoreRing } from "@/components/ui/score-ring"
import { ArrowLeft, Wand2, CheckCircle2, Play, Code2, Copy, AlertTriangle, ArrowRight, Printer } from "lucide-react"
import { toast } from "sonner"

export default function ImprovementLab() {
  const { id } = useParams<{ id: string }>()
  
  const [parentAnalysis, setParentAnalysis] = useState<SavedAnalysis | null>(null)
  
  // Pipeline State
  const [step, setStep] = useState<"paste" | "analyzing" | "before-result" | "improving" | "re-analyzing" | "comparing" | "done">("paste")
  
  // Data State
  const [code, setCode] = useState("")
  const [beforeAnalysis, setBeforeAnalysis] = useState<AnalysisResult | null>(null)
  const [improvementData, setImprovementData] = useState<CodeImprovementParsed | null>(null)
  const [afterAnalysis, setAfterAnalysis] = useState<AnalysisResult | null>(null)
  
  // Loading texts
  const [loadingText, setLoadingText] = useState("")

  useEffect(() => {
    if (id) {
      const saved = storage.getAnalysis(id)
      if (saved) {
        setParentAnalysis(saved)
        if (saved.improvement) {
          setCode(saved.improvement.originalCode)
          setBeforeAnalysis(saved.result)
          setImprovementData({
            improvedCode: saved.improvement.improvedCode,
            changes: saved.improvement.changes,
            preservedFunctionality: saved.improvement.preservedFunctionality,
            remainingConcerns: saved.improvement.remainingConcerns
          })
          setAfterAnalysis(saved.improvement.improvedAnalysis)
          setStep("done")
        } else if (saved.originalInput) {
          setCode(saved.originalInput)
          setBeforeAnalysis(saved.result)
          setStep("before-result")
        }
      }
    }
  }, [id])

  if (!parentAnalysis) {
    return (
      <div className="p-8 text-center mt-20">
        <h2 className="text-2xl font-bold mb-4">Analysis Not Found</h2>
        <Link to="/history" className={buttonVariants()}>Back to History</Link>
      </div>
    )
  }

  const handleAnalyzeOriginal = async () => {
    if (!code.trim()) {
      toast.error("Please paste your code first.")
      return
    }
    setStep("analyzing")
    setLoadingText("Analyzing original code...")
    
    try {
      const result = await analyzeInterface({
        projectName: parentAnalysis.projectName + " (Code)",
        analysisType: "Frontend Component Review",
        device: parentAnalysis.device,
        audience: "Developers",
        context: "This is a code improvement baseline analysis.",
        input: code,
        demoMode: parentAnalysis.projectName.includes("Demo") || parentAnalysis.id.includes("demo")
      })
      
      // We have to cast any because parsed output matches Result schema but has extra fields
      setBeforeAnalysis(result as any)
      setStep("before-result")
    } catch (err: any) {
      toast.error(err.message || "Analysis failed")
      setStep("paste")
    }
  }

  const handleImproveAndTest = async () => {
    if (!beforeAnalysis || !code) return
    
    try {
      setStep("improving")
      setLoadingText("Generating improvements based on UX flaws...")
      
      const isDemo = parentAnalysis.projectName.includes("Demo") || parentAnalysis.id.includes("demo")
      
      const improved = await improveCode({
        code,
        analysis: beforeAnalysis,
        demoMode: isDemo
      })
      setImprovementData(improved)
      
      setStep("re-analyzing")
      setLoadingText("Running UX analysis on improved code...")
      
      const afterRes = await analyzeInterface({
        projectName: parentAnalysis.projectName + " (Improved)",
        analysisType: "Frontend Component Review",
        device: parentAnalysis.device,
        audience: "Developers",
        context: "This is the improved code version.",
        input: improved.improvedCode,
        demoMode: isDemo
      })
      
      setAfterAnalysis(afterRes as any)
      
      // Save to storage
      const finalImprovement: CodeImprovement = {
        originalCode: code,
        improvedCode: improved.improvedCode,
        changes: improved.changes,
        preservedFunctionality: improved.preservedFunctionality,
        remainingConcerns: improved.remainingConcerns,
        improvedAnalysis: afterRes as any
      }
      
      const updatedAnalysis = { ...parentAnalysis, improvement: finalImprovement }
      storage.saveAnalysis(updatedAnalysis)
      setParentAnalysis(updatedAnalysis)
      
      setStep("done")
      toast.success("Improvement pipeline complete!")
      
    } catch (err: any) {
      toast.error(err.message || "Improvement failed")
      setStep("before-result")
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success("Copied to clipboard")
  }

  const renderProgress = () => (
    <div className="flex flex-col items-center justify-center py-12 animate-in fade-in zoom-in duration-500">
      <div className="w-16 h-16 relative flex items-center justify-center mb-6">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
        <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
        <Wand2 className="w-6 h-6 text-primary animate-pulse" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight mb-2">AI LAB WORKING</h2>
      <p className="text-muted-foreground">{loadingText}</p>
    </div>
  )

  const renderCategoryComparison = () => {
    if (!beforeAnalysis || !afterAnalysis) return null
    
    const categories = [
      { key: "accessibility", label: "Accessibility" },
      { key: "codeQuality", label: "Code Quality" }, // Map visually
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

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4">
          <Link to={`/analysis/${id}`} className={buttonVariants({ variant: "ghost", size: "icon", className: "-ml-2 print:hidden" })}><ArrowLeft className="w-5 h-5" /></Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Wand2 className="w-6 h-6 text-blue-500" /> Code Improvement Lab
            </h1>
            <p className="text-muted-foreground">
              Project: {parentAnalysis.projectName} • Let Gemini automatically fix your UX flaws.
            </p>
          </div>
        </div>
        {step === "done" && (
          <Button 
            variant="outline"
            onClick={() => window.print()} 
            className="print:hidden shrink-0"
          >
            <Printer className="w-4 h-4 mr-2" /> Export PDF
          </Button>
        )}
      </div>

      {(step === "analyzing" || step === "improving" || step === "re-analyzing" || step === "comparing") && renderProgress()}

      {step === "paste" && (
        <Card className="animate-in fade-in duration-500">
          <CardHeader>
            <CardTitle>STEP 1 — PASTE YOUR CODE</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/30 overflow-hidden flex flex-col">
              <div className="bg-muted px-4 py-2 border-b flex justify-between items-center text-sm font-medium text-muted-foreground">
                <span>Frontend Component Code (React, HTML, CSS, TSX)</span>
              </div>
              <textarea 
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste the frontend code corresponding to this analysis here..."
                className="w-full h-[400px] p-4 bg-transparent outline-none resize-y font-mono text-sm leading-relaxed"
                spellCheck={false}
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleAnalyzeOriginal} size="lg" disabled={!code.trim()}>
                <Play className="w-4 h-4 mr-2" /> Analyze Code
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {step === "before-result" && beforeAnalysis && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
          <Card>
            <CardHeader className="border-b bg-muted/20 pb-4">
              <CardTitle className="text-xl text-muted-foreground flex items-center gap-2">
                <Code2 className="w-5 h-5" /> ORIGINAL CODE ANALYSIS
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Overall Score</h3>
                  <ScoreRing score={beforeAnalysis.overallScore} size={140} strokeWidth={10} />
                </div>
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
                  {Object.entries(beforeAnalysis.categoryScores).slice(0,6).map(([key, value]) => (
                     <div key={key} className="bg-muted/30 p-3 rounded-lg border text-center">
                       <div className="text-xs text-muted-foreground mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                       <div className="font-bold text-lg">{value}</div>
                     </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 border-t pt-6">
                <h3 className="font-semibold text-lg flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500"/> Strengths</h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {beforeAnalysis.positiveFindings.map((finding, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
                      {finding}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t pt-6 mt-6">
                <h3 className="font-semibold text-lg flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-orange-500"/> Priority Improvements</h3>
                <div className="grid gap-3">
                  {beforeAnalysis.issues.map((issue) => (
                    <div key={issue.id} className="p-3 border rounded-md text-sm">
                      <span className="font-semibold">{issue.title}</span> - <span className="text-muted-foreground">{issue.recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/10 via-card to-background border-blue-500/20 shadow-lg">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold tracking-tight mb-2">Ready to improve?</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                Gemini will create an improved version based on these flaws, then automatically run the same analysis again so you can see whether the changes actually helped.
              </p>
              <Button onClick={handleImproveAndTest} size="lg" className="text-lg px-8 py-6 h-auto shadow-xl hover:scale-105 transition-transform">
                <Wand2 className="w-5 h-5 mr-2" /> Improve Code & Test Again
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {step === "done" && improvementData && afterAnalysis && beforeAnalysis && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-dashed border-2">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-muted-foreground">BEFORE</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ScoreRing score={beforeAnalysis.overallScore} size={120} strokeWidth={8} />
              </CardContent>
            </Card>
            <Card className="border-primary/50 shadow-lg bg-primary/5">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-primary flex items-center justify-center gap-2">
                  AFTER <CheckCircle2 className="w-5 h-5" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <ScoreRing score={afterAnalysis.overallScore} size={120} strokeWidth={8} />
                <div className="mt-4 font-bold text-xl text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-4 py-1 rounded-full">
                  +{afterAnalysis.overallScore - beforeAnalysis.overallScore} POINTS
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Category Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              {renderCategoryComparison()}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Improvement Changelog</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {improvementData.changes.map((change, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{change.category}</h4>
                      <p className="text-foreground mt-1">{change.description}</p>
                      <p className="text-sm text-muted-foreground mt-1 border-l-2 pl-3 ml-1">Reason: {change.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6 print:block print:space-y-8">
            <Card className="flex flex-col h-[600px] print:h-auto">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-muted-foreground">Original Code</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => copyToClipboard(code)} className="print:hidden">
                  <Copy className="w-4 h-4 mr-2" /> Copy
                </Button>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-hidden relative border-t print:overflow-visible print:block">
                <textarea 
                  readOnly
                  value={code}
                  className="absolute inset-0 w-full h-full p-4 bg-muted/10 font-mono text-xs resize-none outline-none text-muted-foreground print:hidden"
                />
                <pre className="hidden print:block p-4 font-mono text-xs whitespace-pre-wrap break-words text-muted-foreground">
                  {code}
                </pre>
              </CardContent>
            </Card>

            <Card className="flex flex-col h-[600px] border-primary/30 shadow-md print:h-auto print:mt-8">
              <CardHeader className="flex flex-row items-center justify-between pb-2 bg-primary/5">
                <CardTitle className="text-primary flex items-center gap-2"><Wand2 className="w-4 h-4"/> Improved Code</CardTitle>
                <Button variant="outline" size="sm" onClick={() => copyToClipboard(improvementData.improvedCode)} className="bg-background print:hidden">
                  <Copy className="w-4 h-4 mr-2" /> Copy
                </Button>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-hidden relative border-t print:overflow-visible print:block">
                <textarea 
                  readOnly
                  value={improvementData.improvedCode}
                  className="absolute inset-0 w-full h-full p-4 bg-blue-500/5 font-mono text-xs resize-none outline-none print:hidden"
                />
                <pre className="hidden print:block p-4 font-mono text-xs whitespace-pre-wrap break-words">
                  {improvementData.improvedCode}
                </pre>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Tests & Validation (Static AI Analysis)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold mb-4 border-b pb-2">Before Validation</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Issues Found:</span>
                      <span className="font-bold text-red-500">{beforeAnalysis.issues.length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Critical Vulnerabilities:</span>
                      <span className="font-bold">{beforeAnalysis.issues.filter(i => i.severity === 'critical').length}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4 border-b pb-2">After Validation</h4>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Issues Found:</span>
                      <span className="font-bold text-green-500">{afterAnalysis.issues.length}</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Critical Vulnerabilities:</span>
                      <span className="font-bold text-green-500">{afterAnalysis.issues.filter(i => i.severity === 'critical').length}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-card to-muted/30">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold tracking-tight mb-6">FINAL IMPROVEMENT REPORT</h2>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Score Jump</div>
                  <div className="text-3xl font-bold text-primary">{beforeAnalysis.overallScore} <ArrowRight className="inline mx-2"/> {afterAnalysis.overallScore}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Remaining Concerns</div>
                  <div className="text-lg font-medium">
                    {improvementData.remainingConcerns.length > 0 ? improvementData.remainingConcerns[0] : "Manual browser verification recommended."}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50 print:hidden">
                <Button variant="outline" size="lg" onClick={() => copyToClipboard(improvementData.improvedCode)}>
                  <Copy className="w-4 h-4 mr-2" /> Copy Final Code
                </Button>
                <Button variant="outline" size="lg" onClick={() => window.print()}>
                  <Printer className="w-4 h-4 mr-2" /> Export PDF
                </Button>
                <Button variant="secondary" size="lg" onClick={() => {
                  setCode(improvementData.improvedCode)
                  setBeforeAnalysis(afterAnalysis)
                  setStep("before-result")
                }}>
                  <Play className="w-4 h-4 mr-2" /> Run Another Improvement Iteration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
