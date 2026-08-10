import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const cleanCodeForLiveRender = (rawCode: string) => {
  if (!rawCode) return { code: "", noInline: false }
  
  let code = rawCode
    // Remove imports robustly
    .replace(/import[\s\S]*?(?:from\s+['"][^'"]+['"]|;)(?:\n|$)/g, "")
    // Remove trailing "export default Name;"
    .replace(/export\s+default\s+(?!function|class|const|let|var)[a-zA-Z0-9_]+;?(?:\n|$)/g, "")
    // Remove inline export keywords
    .replace(/export\s+default\s+/g, "")
    .replace(/export\s+/g, "")
    .trim()

  const match = code.match(/(?:const|function|class)\s+([A-Z][a-zA-Z0-9_]*)/)
  if (match && match[1]) {
    code += `\n\nrender(<${match[1]} />);`
    return { code, noInline: true }
  }
  
  return { code, noInline: false }
}
