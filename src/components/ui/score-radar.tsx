import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts"

interface ScoreRadarProps {
  data: {
    uxClarity: number
    accessibility: number
    responsiveDesign: number
    visualHierarchy: number
    interactionDesign: number
    contentClarity: number
  }
}

export function ScoreRadar({ data }: ScoreRadarProps) {
  const chartData = [
    { subject: "UX Clarity", score: data.uxClarity },
    { subject: "Accessibility", score: data.accessibility },
    { subject: "Responsiveness", score: data.responsiveDesign },
    { subject: "Visual Hierarchy", score: data.visualHierarchy },
    { subject: "Interaction", score: data.interactionDesign },
    { subject: "Content", score: data.contentClarity },
  ]

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: "currentColor", fontSize: 12 }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            tick={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "8px", color: "var(--foreground)" }}
            itemStyle={{ color: "var(--foreground)" }}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="hsl(var(--primary))"
            fill="hsl(var(--primary))"
            fillOpacity={0.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
