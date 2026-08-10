import { useTheme } from "@/components/theme-provider"

export default function Settings() {
  const { theme, setTheme } = useTheme()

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
      </div>
    </div>
  )
}
