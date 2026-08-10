import { useState, useEffect } from "react"
import { useTheme } from "@/components/theme-provider"
import { storage } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Trash2, Plus } from "lucide-react"

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const [rules, setRules] = useState<string[]>([])
  const [newRule, setNewRule] = useState("")

  useEffect(() => {
    setRules(storage.getCustomRules())
  }, [])

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRule.trim()) return
    const updated = [...rules, newRule.trim()]
    setRules(updated)
    storage.saveCustomRules(updated)
    setNewRule("")
  }

  const handleDeleteRule = (index: number) => {
    const updated = rules.filter((_, i) => i !== index)
    setRules(updated)
    storage.saveCustomRules(updated)
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-6">Settings</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4">Appearance</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setTheme("light")}
              className={`px-4 py-2 rounded-md border ${theme === 'light' ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-input hover:bg-accent hover:text-accent-foreground'}`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`px-4 py-2 rounded-md border ${theme === 'dark' ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-input hover:bg-accent hover:text-accent-foreground'}`}
            >
              Dark
            </button>
            <button
              onClick={() => setTheme("system")}
              className={`px-4 py-2 rounded-md border ${theme === 'system' ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-input hover:bg-accent hover:text-accent-foreground'}`}
            >
              System
            </button>
          </div>
        </section>

        <section className="pt-6 border-t border-border/50">
          <h2 className="text-xl font-semibold mb-2">Custom Guidelines</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Define specific coding standards, rules, and restrictions for the AI Code Improvement Lab. These will be dynamically injected into the AI prompt.
          </p>

          <form onSubmit={handleAddRule} className="flex gap-2 mb-6 max-w-2xl">
            <input 
              value={newRule}
              onChange={(e) => setNewRule(e.target.value)}
              placeholder="e.g., 'Always use Tailwind CSS', 'Never use inline styles'"
              className="flex-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            />
            <Button type="submit">
              <Plus className="w-4 h-4 mr-2" /> Add Rule
            </Button>
          </form>

          {rules.length === 0 ? (
            <div className="text-sm text-muted-foreground italic bg-muted/20 p-4 rounded-md border border-dashed">
              No custom guidelines defined. The AI will use its default best practices.
            </div>
          ) : (
            <ul className="space-y-3 max-w-2xl">
              {rules.map((rule, index) => (
                <li key={index} className="flex items-start justify-between gap-4 p-3 rounded-md border bg-card hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 shrink-0 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold mt-0.5">
                      {index + 1}
                    </div>
                    <span className="text-sm leading-relaxed">{rule}</span>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteRule(index)}
                    className="shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
