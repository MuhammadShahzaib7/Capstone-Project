import { Card, CardContent, CardHeader } from "./card"
import { Loader2 } from "lucide-react"

export function ReportSkeleton() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col items-center justify-center py-4 mb-4 text-primary">
        <Loader2 className="w-10 h-10 animate-spin mb-4" />
        <h2 className="text-xl font-semibold animate-pulse">AI is analyzing your interface...</h2>
        <p className="text-sm text-muted-foreground animate-pulse delay-150">This usually takes about 5-8 seconds</p>
      </div>

      <div className="flex items-center gap-4 mb-4 opacity-50">
        <div className="h-10 w-10 bg-muted rounded-md animate-pulse" />
        <div className="space-y-2">
          <div className="h-8 w-64 bg-muted rounded animate-pulse" />
          <div className="h-4 w-48 bg-muted rounded animate-pulse delay-75" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <div className="h-6 w-40 bg-muted rounded animate-pulse" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-4 w-full bg-muted rounded animate-pulse" />
            <div className="h-4 w-[90%] bg-muted rounded animate-pulse delay-75" />
            <div className="h-4 w-[95%] bg-muted rounded animate-pulse delay-100" />
            <div className="h-4 w-[80%] bg-muted rounded animate-pulse delay-150" />
            
            <div className="flex gap-4 mt-6">
              <div className="h-20 flex-1 bg-muted rounded-lg animate-pulse" />
              <div className="h-20 flex-1 bg-muted rounded-lg animate-pulse delay-75" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="flex items-center justify-center p-6">
          <div className="w-[160px] h-[160px] rounded-full border-8 border-muted animate-pulse flex items-center justify-center">
            <div className="h-12 w-16 bg-muted rounded animate-pulse delay-150" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 opacity-50">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i}>
            <CardContent className="p-4 flex flex-col items-center justify-center h-32">
              <div className="h-4 w-24 bg-muted rounded mb-4 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
              <div className="w-16 h-16 rounded-full border-4 border-muted animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
