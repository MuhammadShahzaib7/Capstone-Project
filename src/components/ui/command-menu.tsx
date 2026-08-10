import { useEffect, useState } from "react"
import { Command } from "cmdk"
import { useNavigate } from "react-router-dom"
import { Search, Plus, History, Settings as SettingsIcon, Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "../theme-provider"
import "./command.css"

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { setTheme } = useTheme()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = (command: () => void) => {
    setOpen(false)
    command()
  }

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground bg-muted/50 rounded-md border hover:bg-muted/80 transition-colors w-full justify-between"
      >
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4" />
          <span>Search or jump to...</span>
        </div>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="fixed left-[50%] top-[20%] z-[100] w-full max-w-[640px] translate-x-[-50%] rounded-xl border bg-card shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <Command className="flex flex-col h-full w-full" label="Global Command Menu">
              <div className="flex items-center border-b px-3">
                <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                <Command.Input 
                  autoFocus 
                  placeholder="Type a command or search..." 
                  className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Command.List className="max-h-[300px] overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                  No results found.
                </Command.Empty>
                
                <Command.Group heading="Navigation" className="px-2 py-1 text-xs font-medium text-muted-foreground">
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate("/"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Monitor className="mr-2 h-4 w-4" />
                    Dashboard
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate("/analyze"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    New Analysis
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate("/history"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <History className="mr-2 h-4 w-4" />
                    History
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => navigate("/settings"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <SettingsIcon className="mr-2 h-4 w-4" />
                    Settings
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-1 h-px bg-border" />

                <Command.Group heading="Theme" className="px-2 py-1 text-xs font-medium text-muted-foreground">
                  <Command.Item 
                    onSelect={() => runCommand(() => setTheme("light"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Sun className="mr-2 h-4 w-4" />
                    Light Mode
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => setTheme("dark"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Moon className="mr-2 h-4 w-4" />
                    Dark Mode
                  </Command.Item>
                  <Command.Item 
                    onSelect={() => runCommand(() => setTheme("system"))}
                    className="flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Monitor className="mr-2 h-4 w-4" />
                    System Theme
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </>
  )
}
