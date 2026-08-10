import { Link, useLocation } from "react-router-dom"
import { BarChart3, Settings, Info, History, GitCompare, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

import { CommandMenu } from "../ui/command-menu"

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const location = useLocation()
  
  const navItems = [
    { name: "Overview", href: "/", icon: BarChart3 },
    { name: "Analyze", href: "/analyze", icon: Activity },
    { name: "Evolution", href: "/evolution", icon: GitCompare },
    { name: "History", href: "/history", icon: History },
  ]

  const secondaryNavItems = [
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "About", href: "/about", icon: Info },
  ]

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border bg-card">
      <div className="flex h-16 items-center px-6 font-bold text-xl tracking-tight text-primary">
        <span className="text-blue-500 mr-2">UI</span> EVOLUTION
      </div>
      <div className="px-4 pb-2 pt-1 hidden md:block">
        <CommandMenu />
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-2">
        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0",
                    isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
        
        <div className="mt-8 px-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 px-3">
            System
          </div>
          <nav className="space-y-1">
            {secondaryNavItems.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    "group flex items-center rounded-md px-3 py-2 text-sm font-medium",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon
                    className={cn(
                      "mr-3 h-5 w-5 flex-shrink-0",
                      isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                    )}
                    aria-hidden="true"
                  />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
      
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          AI Status: Ready
        </div>
      </div>
    </div>
  )
}
