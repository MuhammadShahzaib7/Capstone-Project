import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import type { SavedAnalysis } from "@/lib/storage"

interface TrendChartProps {
  analyses: SavedAnalysis[]
}

export function TrendChart({ analyses }: TrendChartProps) {
  // Sort from oldest to newest for the chart timeline
  const sortedAnalyses = [...analyses].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  
  const chartData = sortedAnalyses.map(a => ({
    name: new Date(a.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    score: a.result.overallScore,
    project: a.projectName
  }))

  if (chartData.length < 2) {
    return (
      <div className="flex h-full min-h-[250px] w-full flex-col items-center justify-center text-center text-muted-foreground">
        <p>Not enough data for trend analysis.</p>
        <p className="text-sm">Run more analyses to see your progress over time.</p>
      </div>
    )
  }

  return (
    <div className="w-full h-[250px] mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
          <XAxis 
            dataKey="name" 
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
            dy={10}
          />
          <YAxis 
            domain={[0, 100]} 
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "var(--muted-foreground)" }}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "8px", color: "var(--foreground)" }}
            labelStyle={{ fontWeight: "bold", marginBottom: "4px" }}
            formatter={(value: any, _name: any, props: any) => [value, props.payload.project]}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="hsl(var(--primary))"
            strokeWidth={3}
            dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "hsl(var(--primary))", strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
