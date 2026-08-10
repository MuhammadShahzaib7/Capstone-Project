import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { analyzeInterface, APIError } from "@/lib/ai/client"
import { storage } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ReportSkeleton } from "@/components/ui/report-skeleton"
import { toast } from "sonner"

export default function Analyze() {
  const navigate = useNavigate()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  
  const [formData, setFormData] = useState({
    projectName: "",
    analysisType: "UI/UX Review",
    device: "Desktop",
    audience: "General users",
    context: "",
    input: ""
  })

  const handleSubmit = async (e: React.FormEvent, demoMode = false) => {
    e.preventDefault()
    if (!formData.projectName || !formData.input) return
    
    setIsAnalyzing(true)
    
    try {
      const result = await analyzeInterface({ ...formData, demoMode } as any)
      
      const newAnalysis = {
        id: crypto.randomUUID(),
        projectId: formData.projectName.toLowerCase().replace(/\s+/g, '-'),
        projectName: formData.projectName,
        date: new Date().toISOString(),
        analysisType: formData.analysisType as any,
        device: formData.device as any,
        result: result as any,
        originalInput: formData.input
      }
      
      storage.saveAnalysis(newAnalysis)
      toast.success("Analysis complete!")
      navigate(`/analysis/${newAnalysis.id}`)
      
    } catch (err: any) {
      toast.error(err instanceof APIError ? err.message : "An unexpected error occurred.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  if (isAnalyzing) {
    return <ReportSkeleton />
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold tracking-tight mb-2">Analyze Interface</h1>
      <p className="text-muted-foreground mb-8">Submit your UI for AI-powered UX evaluation.</p>

      <Card className="animate-in slide-in-from-bottom-8 fade-in duration-700">
        <CardContent className="p-6 sm:p-8">
          <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="projectName" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Project Name <span className="text-destructive">*</span></label>
                <input 
                  id="projectName"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="e.g. Orbit Dashboard"
                  value={formData.projectName}
                  onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="analysisType" className="text-sm font-medium leading-none">Analysis Type</label>
                <select 
                  id="analysisType"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  value={formData.analysisType}
                  onChange={(e) => setFormData({...formData, analysisType: e.target.value})}
                >
                  <option>UI/UX Review</option>
                  <option>Accessibility Review</option>
                  <option>Responsive Design Review</option>
                  <option>Frontend Component Review</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="device" className="text-sm font-medium leading-none">Target Device</label>
                <select 
                  id="device"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  value={formData.device}
                  onChange={(e) => setFormData({...formData, device: e.target.value})}
                >
                  <option>Desktop</option>
                  <option>Tablet</option>
                  <option>Mobile</option>
                  <option>All</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="audience" className="text-sm font-medium leading-none">Target Audience</label>
                <select 
                  id="audience"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  value={formData.audience}
                  onChange={(e) => setFormData({...formData, audience: e.target.value})}
                >
                  <option>General users</option>
                  <option>Beginner</option>
                  <option>Professional users</option>
                  <option>Admin users</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="context" className="text-sm font-medium leading-none">Additional Context (Optional)</label>
              <textarea 
                id="context"
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                placeholder="E.g., We are migrating this to Tailwind..."
                value={formData.context}
                onChange={(e) => setFormData({...formData, context: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="input" className="text-sm font-medium leading-none flex justify-between">
                <span>Interface Input (HTML/JSX) <span className="text-destructive">*</span></span>
                <span className="text-xs text-muted-foreground font-normal">{formData.input.length} chars</span>
              </label>
              <textarea 
                id="input"
                required
                className="flex min-h-[300px] font-mono w-full rounded-md border border-input/50 bg-[#1e1e1e] text-[#d4d4d4] p-4 text-sm ring-offset-background placeholder:text-muted-foreground/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shadow-inner"
                placeholder="Paste your React component, HTML, or UI description here...&#10;&#10;const Button = () => {&#10;  return <button>Click me</button>&#10;}"
                value={formData.input}
                onChange={(e) => setFormData({...formData, input: e.target.value})}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Run Analysis
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={(e) => handleSubmit(e, true)}>
                Load Demo
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
